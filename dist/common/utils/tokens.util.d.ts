import jwt from "jsonwebtoken";
export declare const generateAccessToken: (payload: object) => string;
export declare const generateRefreshToken: (payload: object) => string;
export declare const verifyRefreshToken: (token: string) => string | jwt.JwtPayload;
export declare const generateOtpCode: (digits?: number) => string;
//# sourceMappingURL=tokens.util.d.ts.map