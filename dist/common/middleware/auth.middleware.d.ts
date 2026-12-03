import { Request, Response, NextFunction } from "express";
export interface AuthUser {
    id: string;
    role?: string;
}
export interface AuthRequest extends Request {
    user?: AuthUser;
}
export declare const authenticate: (req: AuthRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map