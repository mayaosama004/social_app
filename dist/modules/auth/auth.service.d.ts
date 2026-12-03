import { Request, Response, NextFunction } from 'express';
declare class AuthService {
    private readonly _userRepo;
    constructor();
    signUp: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map