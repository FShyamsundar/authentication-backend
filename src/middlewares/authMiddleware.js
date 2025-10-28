import jwt from "jsonwebtoken";
import User from "../model/User.js";

export const authUser = async (req, res, next) => {
    try {
        const token = req.header("Authorization");
        if (!token) {
            return res.status(401).json({ 
                status: "error",
                message: "Access denied. No token provided."
            });
        }

        if (!token.startsWith("Bearer ")) {
            return res.status(401).json({ 
                status: "error",
                message: "Invalid token format. Use Bearer <token>"
            });
        }

        const tokenString = token.split(" ")[1];
        const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("-password");
        
        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "User not found"
            });
        }
        
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            status: "error",
            message: "Invalid token"
        });
    }
}
