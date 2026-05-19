import { Router } from "express";
import { register } from "../controllers/register";
import { login } from "../controllers/login";
import { verify } from "../controllers/verify";
import { createShortUrl } from "../controllers/createShortUrl";
import { redirectUrl } from "../controllers/redirectUrl";
import { deactivateUrl } from "../controllers/deactivateUrl";
import { activateUrl } from "../controllers/activateUrl";

const router = Router();

router.get("/", (req, res) => {
    res.json({
        message: "API working"
    });

});

router.post("/register", register);
router.post("/login", login);
router.post("/verify", verify);
router.post("/url", createShortUrl);
router.get("/:shortCode", redirectUrl);
router.put("/url/deactivate/:id", deactivateUrl);
router.put("/url/activate/:id", activateUrl);

export default router;