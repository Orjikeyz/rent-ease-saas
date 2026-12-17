
const bcrypt = require("bcrypt");
const User = require("../model/User");
const responseData = require("../middlewares/response");


const register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        // 1. Validate input
        if ( typeof name !== "string" || typeof email !== "string" || typeof password !== "string" || typeof phone !== "string" || !name.trim() || !email.trim() || !password || !phone.trim()) {
            return responseData(res, "error", 400, "All fields are required", [], "");
        }

        // 2. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim()) || email.length > 254) {
            return responseData(res, "error", 400, "Please provide a valid email address", [], "");
        }

        // 3. Validate password
        if (password.length < 6 || password.length > 128) {
            return responseData(res, "error", 400, "Password must be between 6 and 128 characters", [], "");
        }

        // 4. Check existing email
        const existingUser = await User.findOne({ email: email.trim().toLowerCase()});

        if (existingUser) {
            return responseData(res, "error", 409, "Email is already registered", [], "");
        }

        // 5. Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // 6. Create user
        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            phone: phone.trim(),
            accountStatus: "active"
        });

        // 7. Return safe user data
        const result = {
            user_id: user.user_id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            accountStatus: user.accountStatus
        };

        return responseData(res, "success", 201, "Account created successfully", result, "");

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === 11000) {
            return responseData(res, "error", 409, "Email is already registered", [], "");
        }

        return responseData(res, "error", 500, "Internal server error", [], "");
    }
};

const login = async (req, res) => {
    try {
        let { email, password } = req.body;

        // Validate input
        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password || email.length > 254 || password.length > 128) {
            return responseData(res, "error", 400, "Email and password are required", [], "");
        }

        email = email.trim().toLowerCase();

        // Find user
        const user = await User.findOne({ email }).select("_id user_id email name phone password accountStatus");


        if (!user) {
            return responseData(res, "error", 401, "Invalid email or password", [], "");
        }

        // // Verify password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return responseData(res, "error", 401, "Invalid email or password", [], "");
        }

        // Check account status
        if (user.accountStatus !== "active") {
            return responseData(res, "error", 403, `Your account is ${user.accountStatus}`, [], "");
        }

        // Regenerate session
        req.session.regenerate((err) => {
            if (err) {
                console.error("Session error:", err);
                return responseData(res, "error", 500, "Unable to create login session", [], "");
            }

            req.session.cookie.maxAge = 30 * 60 * 1000;

            // Store user in session
            req.session.user = {
                user_id: user.user_id.toString(),
                name: user.name,
                email: user.email,
                phone: user.phone,
                accountStatus: user.accountStatus
            };

            // Save session
            req.session.save((err) => {
                if (err) {
                    console.error("Session save error:", err);
                    return responseData(res, "error", 500, "Unable to save login session", [], "");
                }

                const result = { 
                    user_id: user.user_id.toString(), 
                    name: user.name, 
                    email: user.email, 
                    phone: user.phone, 
                    accountStatus: user.accountStatus 
                };

                console.log(result)
                return responseData(res, "success", 200, "Login successful", result, "");
            });
        });

    } catch (error) {
        console.error("Login error:", error);
        return responseData(res, "error", 500, "Internal server error", [], "");
    }
};

const logout = async (req, res) => {
    try {
        if (!req.session || !req.session.user) {
            return responseData(res, "error", 401, "You are not logged in", [], "");
        }

        req.session.destroy((err) => {
            if (err) {
                console.error("Logout error:", err);
                return responseData(res, "error", 500, "Unable to logout. Please try again.", [], "");
            }

            res.clearCookie("rentEase.sid", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "none", path: "/" });

            return responseData(res, "success", 200, "Logout successful", [], "");
        });

    } catch (error) {
        console.error("Logout error:", error);
        return responseData(res, "error", 500, "Internal server error", [], "");
    }
};

module.exports = {
    register, 
    login, 
    logout
};
