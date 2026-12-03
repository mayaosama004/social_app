import { Request, Response, NextFunction } from 'express';
export declare class AppError extends Error {
    message: any;
    statusCode: number;
    constructor(message: any, statusCode?: number);
}
export declare const GlobalErrorHandling: (err: AppError, req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=globalErorrHandling.d.ts.map