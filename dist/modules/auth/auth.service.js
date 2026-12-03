"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globalErorrHandling_js_1 = require("../../common/utils/globalErorrHandling.js");
const user_repository_js_1 = require("../../DB/repositories/user.repository.js");
// import { DBrepo } from '../../DB/DBrepo.js';
class AuthService {
    _userRepo = new user_repository_js_1.UserRepository();
    constructor() { }
    signUp = async (req, res, next) => {
        const { email, fName, lName, password, gender, phone } = req.body;
        const emailExist = await this._userRepo.findOne({ email });
        if (emailExist)
            throw new globalErorrHandling_js_1.AppError("email already exist", 409);
        const user = await this._userRepo.create({
            email,
            fName,
            lName,
            password,
            gender,
            phone
        });
        res.status(200).json({ message: "Done" });
    };
}
exports.default = new AuthService();
//# sourceMappingURL=auth.service.js.map