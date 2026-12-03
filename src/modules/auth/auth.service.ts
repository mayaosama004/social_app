
import { Request, Response, NextFunction, Application } from 'express';
import authRouter from './auth.controller.js';
import userModel, { IUser } from '../../DB/models/user.model.js';
import { AppError } from '../../common/utils/globalErorrHandling.js';
import { signUpSchema } from './auth.validation.js';
import { HydratedDocument } from 'mongoose';
import { UserRepository } from '../../DB/repositories/user.repository.js';
// import { DBrepo } from '../../DB/DBrepo.js';


class AuthService{

    private readonly _userRepo = new UserRepository()

    constructor(){}


    signUp = async  (req: Request, res: Response, next: NextFunction) => {

    const {email, fName, lName, password, gender, phone}: IUser = req.body

    const emailExist = await this._userRepo.findOne({email}as any)
    if(emailExist) throw new AppError("email already exist",409)
    const user= await this._userRepo.create({
        email,
        fName,
        lName,
        password,
        gender, 
        phone
    } as Partial<IUser>)

    res.status(200).json({message:"Done"})
}

}
export default new AuthService()