const bcrypt = require('bcryptjs');
const User = require('../../models/User');

//register
const registerUser = async (req, res) => {
    const { email, userName, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = new User({ userName, email, password: hashedPassword });

        await newUser.save();

        res.status(200).json({
            success: true,
            message: "Registration Successful"
        })
    } catch (error) {
        console.log("failed to signup", error);
        res.status(500).json({
            success: false,
            message: "Failed to signup"
        });
    }
}

//login
const login = async (req, res) => {
    const { email, password } = req.body;
    try {

    } catch (error) {
        console.log("failed to login", error);
        res.status(500).json({
            success: false,
            message: "Failed to login"
        });
    }
}

//auth middleware


//logout

module.exports = { registerUser }