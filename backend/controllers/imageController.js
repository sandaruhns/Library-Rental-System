
const { Readable } = require("stream");
const { getGridFSBucket } = require("../config/gridfs");
const Book = require("../models/Book");

// Upload book cover
const uploadBookCover = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const bucket = getGridFSBucket();

        const readableStream = Readable.from(req.file.buffer);

        const uploadStream = bucket.openUploadStream(
            req.file.originalname,
            {
                contentType: req.file.mimetype
            }
        );

        readableStream.pipe(uploadStream);

        uploadStream.on("finish", async () => {
            try {
                const book = await Book.findByIdAndUpdate(
                    req.params.id,
                    {
                        coverImage: uploadStream.id
                    },
                    { new: true }
                );

                if (!book) {
                    await bucket.delete(uploadStream.id);

                    return res.status(404).json({
                        message: "Book not found"
                    });
                }

                res.status(200).json({
                    message: "Book cover uploaded successfully",
                    book
                });
            } catch (error) {
                await bucket.delete(uploadStream.id).catch(() => {});
                res.status(500).json({
                    message: "Failed to save book cover",
                    error: error.message
                });
            }
        });

        uploadStream.on("error", (error) => {
            res.status(500).json({
                message: "Image upload failed",
                error: error.message
            });
        });

    } catch (error) {
        res.status(500).json({
            message: "Upload failed",
            error: error.message
        });
    }
};

// Display book cover
const getBookCover = async (req, res) => {
    try {
        const bucket = getGridFSBucket();

        const files = await bucket.find({
            _id: new (require("mongoose").Types.ObjectId)(req.params.id)
        }).toArray();

        if (!files.length) {
            return res.status(404).json({
                message: "Image not found"
            });
        }

        res.set("Content-Type", files[0].contentType || "image/jpeg");

        bucket.openDownloadStream(files[0]._id).pipe(res);

    } catch (error) {
        res.status(400).json({
            message: "Invalid image ID",
            error: error.message
        });
    }
};

module.exports = {
    uploadBookCover,
    getBookCover
};
