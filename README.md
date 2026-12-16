# Library-Rental-System

# BookNest – Setup Instructions

Follow these steps to run the project locally.

### 1. Clone the Repository

bash,
git clone YOUR_GITHUB_REPOSITORY_URL
cd library-rental-system


### 2. Backend Setup

Open a terminal and navigate to the backend folder:

bash,
cd backend
npm install


Create a `.env` file inside the backend folder and add your MongoDB and email configuration:

env,
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password


### 3. Seed the Database

Run the following command inside the backend folder:

bash,
npm run seed


This will insert the initial 20 sample books into the MongoDB database.

### 4. Start the Backend Server

```bash
npm run dev
```


### 5. Frontend Setup

Open a new terminal and navigate to the frontend folder:

bash,
cd frontend
npm install
npm run dev


### 6. Create an Admin Account

1. Register a normal account through the application.
2. Open MongoDB Atlas.
3. Navigate to the `users` collection.
4. Find your registered user.
5. Change the `role` field from `user` to `admin`.
6. Log in again to access administrator features.
