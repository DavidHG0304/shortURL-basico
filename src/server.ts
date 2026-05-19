import mongoose from "mongoose";

import dotenv from "dotenv";

import app from "./app";

dotenv.config();

mongoose.connect(process.env.MONGO_URI as string)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.log(error);
    });

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });