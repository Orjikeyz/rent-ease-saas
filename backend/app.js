
const express = require("express");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const cors = require("cors");

require("dotenv").config();

const app = express();

const isProduction = process.env.NODE_ENV === "production";

// Trust Render reverse proxy in production
if (isProduction) {
    app.set("trust proxy", 1);
}

// Connect database
const connectDB = require("./config/connect");
connectDB();

// CORS configuration
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(
    session({
        name: "RentEase",
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        rolling: true,

        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI,
            collectionName: "sessions",
            ttl: 60 * 30
        }),

        cookie: {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            maxAge: 30 * 60 * 1000
        }
    })
);

// Routes
const authRoutes = require("./router/authRoutes");
const userRoutes = require("./router/userRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
});
