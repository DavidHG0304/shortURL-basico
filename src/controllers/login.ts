import { Request, Response } from "express";

import bcrypt from "bcrypt";

import User from "../models/User";

export const login = async (
    req: Request,
    res: Response
) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        if (!user.isVerified) {
            return res.status(400).json({
                message: "User not verified"
            });
        }

        res.json({
            valid: true
        });
    }
        catch (error) {
            res.status(500).json({
                error
            });
        }
}