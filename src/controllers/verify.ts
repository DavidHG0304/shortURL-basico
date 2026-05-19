import { Request, Response } from "express";

import User from "../models/User";

export const verify = async (
    req: Request,
    res: Response
) => {
    try {
        const { email, code } = req.body;

        const user = await User.findOne({
            email
        })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        if (user.verificationCode !== code) {
            return res.status(400).json({
                message: "Invalid verification code"
            });
        }

        user.isVerified = true;

        await user.save();

        res.json({
            message: "User verified"
        })
    }
    catch (error) {
        res.status(500).json({
            error
        });
    }
}
