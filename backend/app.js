const express = require("express");
require("dotenv").config();
const app = express();
const connectDB = require("./config/connect")
connectDB() //connect DB


app.use(express.json());       // ✅ parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require("./router/authRoutes")


app.use("/api/auth", authRoutes)



app.listen(3000, ()=> {
    console.log(`Server running on port: ${process.env.PORT}`)
})
