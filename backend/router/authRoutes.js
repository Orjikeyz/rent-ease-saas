const express = require("express")
const rateLimiter = require("../middlewares/ratelimiter")
const router = express.Router()

const authController = require("../controllers/auth")
router.post("/register", authController.register)
router.post("/login", rateLimiter, authController.login)
router.post("/logout", authController.logout)

module.exports = router