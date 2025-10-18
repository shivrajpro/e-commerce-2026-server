const bcrypt = require('bcryptjs');
const User = require('../../models/User');
const jwt = require('jsonwebtoken');
//register
const registerUser = async (req, res) => {
    const { email, userName, password } = req.body;

    try {
        const checkUser = await User.findOne({ email })
        if (checkUser) return res.json({
            success: false,
            message: 'User with this email already exists, try login'
        })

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
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const checkUser = await User.findOne({ email });
        if (!checkUser) {
            return res.json({
                success: false,
                message: "User with this email does not exist. Please signup first"
            })
        }

        const checkPasswordMatch = await bcrypt.compare(password, checkUser.password);

        if (!checkPasswordMatch) {
            return res.json({
                success: false,
                message: "Incorrect password, please try again!"
            });
        }

        const token = jwt.sign({
            id: checkUser._id,
            role: checkUser.role,
            email: checkUser.email,
            userName: checkUser.userName
        }, 'CLIENT_SECRET_KEY', { expiresIn: '60m' })

        res.cookie('token', token, { httpOnly: true, secure: false }).json({
            success: true,
            message: 'Login Successful',
            user: {
                email: checkUser.email,
                role: checkUser.role,
                id: checkUser._id,
                userName: checkUser.userName
            }
        })
    } catch (error) {
        console.log("failed to login", error);
        res.status(500).json({
            success: false,
            message: "Failed to login"
        });
    }
}

//auth middleware
const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorised User!"
        })
    }

    try {
        const decodedToken = jwt.verify(token, 'CLIENT_SECRET_KEY');
        req.user = decodedToken;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Unauthorised User!"
        })
    }
}

//logout
const logoutUser = (req, res) => {
    res.clearCookie('token').json({
        success: true,
        message: "Logged out successfully!"
    })
}

module.exports = { registerUser, loginUser, logoutUser, authMiddleware }