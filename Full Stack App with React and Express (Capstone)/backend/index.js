const express = require("express");
const cors = require("cors");
const jwt = require('jsonwebtoken');
const userInformation = require('./controllers/userDB');
const { userController: userControllerFunc } = require('./controllers/userController');
const { jwtMiddleware, jsonContentTypeMiddleware } = require('./middleware/jwtMiddleware');
const itunesRoutes = require('./routes/itunesRoute');

// Create an instance of the express server 
const app = express();
app.use(express.json());

// Define the port number for the server 
const PORT = process.env.PORT || 7050;

// Enable Cross-Origin Resource Sharing 
app.use(cors());

// Apply JSON content type middleware globally
app.use(jsonContentTypeMiddleware);

// User login route
app.post('/api/login', userControllerFunc);

// Simple name-based authentication
app.post('/api/auth/name', (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                error: 'Name is required'
            });
        }

        // Create a simple JWT token with the name
        const token = jwt.sign(
            { name: name.trim(), timestamp: Date.now() },
            'HyperionDev',
            { expiresIn: '24h' }
        );

        res.status(200).json({
            success: true,
            data: { token },
            message: 'Authentication successful'
        });
    } catch (error) {
        console.error('Authentication error:', error);
        res.status(500).json({
            success: false,
            error: 'Authentication failed'
        });
    }
});

// iTunes API routes
app.use('/api/itunes', itunesRoutes);

// Displaying the requested URL for each request 
app.use((req, res, next) => {
    console.log(`Request URL: ${req.url}`);
    next();
});

// Start the server 
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
