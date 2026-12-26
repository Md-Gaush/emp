
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const isAuthentication = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "User Not Authenticated",
                success: false
            });
        }

        const decode = jwt.verify(token, process.env.SECRET_KEY);

        if (!decode?.userId) {
            return res.status(401).json({
                message: "Invalid Token",
                success: false
            });
        }

        req.id = decode.userId;

        next();

    } catch (error) {
        console.log("Authentication Error:", error.message);

        return res.status(401).json({
            message: "Invalid or Expired Token",
            success: false
        });
    }
};
