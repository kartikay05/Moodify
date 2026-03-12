const blacklistModel = require('../models/blacklist.model');
const userModel = require('../models/user.model')
const redis = require('../config/cache')
const jwt = require('jsonwebtoken')

async function authUser(req, res, next) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not Provided."
        })
    }

    // const isTokenBlacklisted = await blacklistModel.findOne({
    //     token
    // })

    const isTokenBlacklisted = await redis.get(token);
    
    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }

    let decoded = null;
    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.user = decoded

        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token."
        })
    }
}


module.exports = { authUser };