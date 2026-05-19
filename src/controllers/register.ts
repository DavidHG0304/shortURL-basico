import { Request, Response } from "express";

import bcrypt from "bcrypt";

import User from "../models/User";
import { match } from "node:assert";

export const register = async (
    req: Request,
    res: Response
) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await User.create({
            email,
            password: hashedPassword,
            isVerified: false,
            verificationCode
        });

        res.json({
            message: "Usuario creado",
            user
        });

    } catch (error) {
        res.status(500).json({
            error
        });
    }
}