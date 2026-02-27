import jwt from "jsonwebtoken";

const SECRET_TOKEN = 'RAHUL_TRACK_TASK'; 

const authMiddleware = (allowedRoles = []) => {

  return (req, res, next) => {

    try {

     
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided" });
      }

    
      const token = authHeader.split(" ")[1];

     
      const decoded = jwt.verify(token, SECRET_TOKEN);

      
      req.user = decoded;

      
      if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      
      next();

    } catch (error) {

      
      return res.status(401).json({
        message: "Invalid or expired token"
      });
    }
  };
};

export default authMiddleware;