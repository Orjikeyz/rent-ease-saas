const express = require("express")
const router = express.Router()

const userController = require("../controllers/user")
const auth = require('../middlewares/authMiddleware');

router.get("/", auth, userController.user)


module.exports = router