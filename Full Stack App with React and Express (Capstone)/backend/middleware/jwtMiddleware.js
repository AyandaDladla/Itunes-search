const jwt = require('jsonwebtoken');

// Define a secured middleware function 
function jwtMiddleware(req, res, next) {
    // Get the token from the request headers 
    const jwtToken = req.headers['authorization']

    //Split the token from the Bearer 
    const tokenExtract = jwtToken.split(' ')[1]

    try {
        // Verify the token using the secret key 
        const payload = jwt.verify(tokenExtract, 'HyperionDev');
        req.payload = payload;
        // Proceed to the protected route 
        next();
    } catch (error) {
        // If token verification fails, return a forbidden response 
        res.status(403).json({ message: 'Invalid token' });
    }
}

// Middleware to check JSON content type
function jsonContentTypeMiddleware(req, res, next) {
    // Check if the request has a content-type header
    const contentType = req.headers['content-type'];

    // For POST, PUT, PATCH requests, ensure JSON content type
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        if (!contentType || !contentType.includes('application/json')) {
            return res.status(400).json({ message: 'Content-Type must be application/json' });
        }
    }

    next();
}

// Export all middleware functions
module.exports = {
    jwtMiddleware,
    jsonContentTypeMiddleware
};