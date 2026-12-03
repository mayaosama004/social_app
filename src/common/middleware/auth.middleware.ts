import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export interface AuthUser {
  id: string;
  role?: string;
}

export interface AuthRequest extends Request {
    user?: AuthUser;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ message: "Unauthorized: Missing token" });
      return;
    }
const token = authHeader.split(" ")[1];
if (!token) {
  res.status(401).json({ message: "Unauthorized: Missing token" });
  return;
}

const secret = process.env.JWT_ACCESS_SECRET || "access_secret";

   const verified = jwt.verify(token, secret) as unknown;
   
 
    
 

if (!verified || typeof verified !== "object" || !("id" in verified)) {
  res.status(401).json({ message: "Unauthorized: Invalid token payload" });
  return;
}

const decoded = verified as JwtPayload & AuthUser;

req.user = {
  id: decoded.id,
  ...(decoded.role !== undefined ? { role: decoded.role } : {}),
};
    next();
  } catch {
    res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};