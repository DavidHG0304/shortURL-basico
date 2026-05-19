import { Request, Response } from "express";

import Url from "../models/Url";

import generateCode from "../utils/generateCode";

export const createShortUrl = async (
    req: Request,
    res: Response
) => {
    try {
        const { email, originalUrl } = req.body;

        let shortCode = "";

        let exists = true;

        while (exists) {
            shortCode = generateCode();

            const existingUrl = await Url.findOne({ shortCode });
            if (!existingUrl) {
                exists = false;
            }
        }
        const url = await Url.create({
            email,
            originalUrl,
            shortCode
        });

        res.json({
            message: "Short URL created",
            shortUrl: `http://localhost:3000/${shortCode}`,
            url
        });
        } catch (error) {
            res.status(500).json({ error: "Error creating short URL" });
        }
    }