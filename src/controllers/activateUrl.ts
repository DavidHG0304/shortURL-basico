import { Request, Response } from "express";

import Url from "../models/Url";

export const activateUrl = async (
    req: Request,
    res: Response
) => {

    try {

        const { id } = req.params;

        const url = await Url.findByIdAndUpdate(
            id,
            {
                active: true
            },
            {
                new: true
            }
        );

        if (!url) {

            return res.status(404).json({
                message: "URL not found"
            });

        }

        res.json({
            message: "URL activated",
            url
        });

    } catch (error) {

        res.status(500).json({
            error
        });

    }

};