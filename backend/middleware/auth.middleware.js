import User from "../models/User.js";
import jwt from "jsonwebtoken";
export const protect = async (req, res, next) => {
  try {
        // Get the Authorization header from the request
        const authHeader = req.headers.authorization
console.log("Auth Header:", authHeader); // Debug log
        // If header is missing or doesn't start with 'Bearer ', block access
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({message: "unauthorised"})
        }

        // Extract the token from the header (after 'Bearer ')
        const token = authHeader.split(" ")[1];
        // Verify the token using the secret key, decode user info
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
console.log("Decoded Token:", decoded); // Debug log
        // Find the user in the database using the ID from the token
        const user = await User.findById(decoded.id);
console.log("Authenticated User:", user); // Debug log
        if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
        }

        // Attach user object to the request so later routes/controllers can use it
        req.user = user;
        // console.log(user);
        
        // Call next middleware or route handler
        next();
  } catch (error) {
    res.status(401).json({ message: error.message || "Not authorized" });
  }
};
export default protect;