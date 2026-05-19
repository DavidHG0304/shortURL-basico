import { Request, Response } from "express";

import Url from "../models/Url";

export const deactivateUrl = async (
    req: Request,
    res: Response
) => {

    try {

        const { id } = req.params;

        const url = await Url.findByIdAndUpdate(
            id,
            {
                active: false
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
            message: "URL deactivated",
            url
        });

    } catch (error) {

        res.status(500).json({
            error
        });

    }

};