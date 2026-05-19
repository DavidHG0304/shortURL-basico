import { Request, Response } from "express";

import Url from "../models/Url";

export const redirectUrl = async (
    req: Request,
    res: Response
) => {

    try {
        const { shortCode } = req.params;
        const url = await Url.findOne({
            shortCode
        });
        if (!url) {
            return res.status(404).json({
                message: "URL not found"
            });
        }
        if (!url.active) {
            return res.status(400).json({
                message: "URL inactive"
            });
        }
        url.clicks += 1;
        await url.save();
        res.redirect(url.originalUrl);
    } catch (error) {
        res.status(500).json({
            error
        });
    }

};