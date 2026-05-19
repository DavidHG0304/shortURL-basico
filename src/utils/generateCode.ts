import crypto from "crypto";

const generateCode = (): string => {
    return crypto.randomBytes(4).toString("hex");
}

export default generateCode;