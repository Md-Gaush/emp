
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const genrateToken = async (res, user, message) => {
    try {
        const token = jwt.sign(
            { userId: user._id },
            process.env.SECRET_KEY,
            { expiresIn: "1d" }
        );

        return res.status(200)
            .cookie("token", token, {
                httpOnly: true,
                secure: true,
                sameSite: "none",
                maxAge: 24 * 60 * 60 * 1000,
                path: "/"
            })
            .json({
                success: true,
                message,
                user
            });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Failed to login",
            success: false
        });
    }
};
