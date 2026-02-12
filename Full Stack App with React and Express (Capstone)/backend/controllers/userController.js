const userInformation = require("./userDB");
const jwt = require("jsonwebtoken");

const userController = (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    // Find the user in the database
    const user = userInformation.find(
        (user) => user.email === email && user.password === password
    );

    if (!user) {
        return res.status(401).json({ message: "Incorrect email or password" });
    }

    // Create a JWT token
    const payload = {
        email: user.email,
        firstName: user.firstName,
        surname: user.surname,
    };

    const token = jwt.sign(payload, "HyperionDev", { algorithm: "HS256", expiresIn: "1h" });

    res.send({ message: `Welcome back ${user.firstName}`, token, user });
};

module.exports = { userController };