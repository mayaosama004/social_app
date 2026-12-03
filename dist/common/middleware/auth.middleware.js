"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authenticate = (req, res, next) => {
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
        const verified = jsonwebtoken_1.default.verify(token, secret);
        if (!verified || typeof verified !== "object" || !("id" in verified)) {
            res.status(401).json({ message: "Unauthorized: Invalid token payload" });
            return;
        }
        const decoded = verified;
        req.user = {
            id: decoded.id,
            ...(decoded.role !== undefined ? { role: decoded.role } : {}),
        };
        next();
    }
    catch {
        res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=auth.middleware.js.map