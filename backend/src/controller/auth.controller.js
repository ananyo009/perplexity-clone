import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import userModel from '../model/user.model.js';
import sendEmail from '../services/email.services.js';
import cookieParser from 'cookie-parser';
import redis from "../config/cache.js"


export async function register(req, res) {
    const { username, email, password } = req.body;

    const isUserExist = await userModel.findOne({
        $or: [
            { email },
            { username }
        ]
    })

    if (isUserExist) {
        return res.status(400).json({
            message: ( isUserExist.username === username)? "User with this username exists ":"User with this email exists",
            success: false,
            err:"user already exists"

        })
    }

    const user = await userModel.create({
        username,
        email,
        password
    })

    const token = jwt.sign({
        id:user._id,
        email: user.email,
        username: user.username
    },process.env.JWT_SECRET)


    await sendEmail({
        to: email,
        subject: "Welcome to Perplexity",
        html: `<h1>Welcome to Perplexity, ${username}!</h1>
        <p>please verify your email address by clicking the link below:</p>
        <a href="http://localhost:3000/auth/user/verify-email?token=${token}">Verify Email</a>
        <P>If you did not create an account, please ignore this email.</P>
        <p>Best regards,<br/>The Perplexity Team</p>
        `
    })

    res.status(201).json({
        message: "User registered successfully",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            verified: user.verified
        },
    })
}


export async function verifyemail(req, res) {
    const { token } = req.query;
    if (!token) {
        return res.status(400).json({
            message: "Token is required",
            success: false,
            err:"token is required"
        })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if (!user) {
        return res.status(400).json({
            message: "User not found",
            success: false,
            err:"user not found"
        })
    }

    user.verified = true;

    await user.save();

    const html = `
    <h1>Email verified successfully</h1>
    <p>Your email has been verified successfully. You can now log in to your account.</p>
    <a href="http://localhost:3000/login">Login</a>
    <p>Best regards,<br/>The Perplexity Team</p>
    `
    res.send(html);
}

export async function login(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password",
            success: false,
            err: "invalid email or password"
        })
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid email or password",
            success: false,
            err: "invalid email or password"
        })
    }

    if (!user.verified) {
        return res.status(400).json({
            message: "Please verify your email address before logging in",
            success: false,
            err: "email not verified"
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" },
    );

    res.cookie("token", token, {
        httpOnly: false,
        secure: false,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000,
        path: '/'
    })

    res.status(200).json({
        message: "User logged in successfully",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            verified: user.verified
        },
        token
    })
}

export async function getME(req, res) {
    const userId = req.user.id;

    const user = await userModel.findById(userId).select("-password");

    if (!user) {
        return res.status(400).json({
            message: "User not found",
            success: false,
            err: "user not found"
        })
    }

    return res.status(200).json({
        message: "User found",
        success: true,
        user
    })
}

export async function logout(req, res) {
    const token = req.cookies?.token

    if (!token) {
        return res.status(404).json({
            message:"no token found"
        })
    }

    res.clearCookie('token');

    if (token && redis.status === "ready") {
      try {
        await redis.set(token, Date.now().toString(), "EX", 60 * 60);
      } catch (error) {
        console.log("Redis logout skipped:", error.message);
      }
    }

     return res.status(201).json({
       message: "logged out successfully",
     });
}