import { Response, NextFunction } from "express";
import { AuthRequest } from "../../common/middleware/auth.middleware";
export declare class UserController {
    getProfile: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
    updateProfile: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
    toggleFollow: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
    searchUsers: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
    getSuggestions: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
    updatePrivacy: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=user.controller.d.ts.map