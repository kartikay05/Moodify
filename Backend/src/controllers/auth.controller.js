const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const redis = require('../config/cache')

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;

        const isUserAlreadyExists = await userModel.findOne({
            $or: [
                { username },
                { email }
            ]
        })

        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: "User With same username or email is already exists."
            })
        }

        const hash = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            username,
            email,
            password: hash
        })


        const token = jwt.sign({
            id: user._id,
            username: user.username
        },
            process.env.JWT_SECRET,
            {
                expiresIn: "3h"
            }
        )

        res.cookie("token", token)


        return res.status(200).json({
            message: "User Registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })


    } catch (error) {
        res.status(500).json({
            message: `Server Error ${error.message}`
        })
    }
}

async function loginUser(req, res) {
    try {
        const { username, email, password } = req.body;

        const user = await userModel.findOne({
            $or: [
                { username },
                { email }
            ]
        }).select("+password")

        if (!user) {
            return res.status(400).json({
                message: "Invalid Credentials"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid Credentials"
            })
        }

        const token = jwt.sign({
            id: user._id,
            username: user.username
        },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        )

        res.cookie("token", token)

        res.status(200).json({
            message: "User LoggedIn successfully!",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })

    } catch (error) {
        return res.status(500).json({
            message: `Server error ${error.message}`
        })
    }
}

async function getMe(req, res) {
    try {
        const user = await userModel.findById(req.user.id)

        res.status(200).json({
            message: "User Fetched successfully!",
            user
        })
    } catch (error) {
        res.status(500).json({
            message: `Server Error ${error.message}`
        })
    }
}

async function logout(req, res) {
    try {
        const token = req.cookies.token;

        res.clearCookie("token")

        // await blacklistModel.create({
        //     token
        // })

        await redis.set(token, Date.now().toString(), "EX", 60 * 60)

        res.status(200).json({
            message: "User Logout successfully!"
        })

    } catch (error) {
        res.status(500).json({
            message: `Server Error ${error.message}`
        })
    }
}

module.exports = { registerUser, loginUser, getMe, logout }
