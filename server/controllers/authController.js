import User from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto";


export const register = async (req, res) => {
    try{
        const {name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10)

        const otp = generateOTP();

        const user = await User.create({name, email, password: hashedPassword, emailVerificationOTP: otp, emailVerificationOTPExpire: Date.now() + 10*60*1000})
    }
}