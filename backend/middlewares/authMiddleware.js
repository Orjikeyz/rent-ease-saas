const responseData = require("../middlewares/response")
const auth = (req, res, next) => {

    // Check if user is logged in
    if (!req.session || !req.session.user) {
        return responseData( res, "error", 401, "Unauthorized. Please login first.", [], "");
    }

    // Check account status
    if (req.session.user.accountStatus !== "active") {
        return responseData( res, "error", 403, "Your account is not active.", [], "");
    }

    // Attach user to request
    req.user = req.session.user;

    next();
};

module.exports = auth