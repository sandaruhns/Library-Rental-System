
const mongoose = require("mongoose");
const { GridFSBucket } = require("mongodb");

let gridFSBucket;

const initializeGridFS = () => {
    if (mongoose.connection.readyState !== 1) {
        throw new Error("MongoDB is not connected");
    }

    gridFSBucket = new GridFSBucket(
        mongoose.connection.db,
        {
            bucketName: "bookCovers"
        }
    );

    console.log("GridFS Initialized Successfully");
};

const getGridFSBucket = () => {
    if (!gridFSBucket) {
        throw new Error("GridFS is not initialized");
    }

    return gridFSBucket;
};

module.exports = {
    initializeGridFS,
    getGridFSBucket
};
