import crypto from "crypto";

const generateRegistrationId = () => {
    return `REG-${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
};

export default generateRegistrationId;