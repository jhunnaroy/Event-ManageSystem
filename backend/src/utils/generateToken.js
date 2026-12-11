import jwt from "jsonwebtoken";

const generateToken = (payload, secret, expiresIn = "7d") => {
  if (!secret) {
    throw new Error("JWT secret is missing");
  }

  return jwt.sign(payload, secret, {
    expiresIn,
  });
};

export default generateToken;