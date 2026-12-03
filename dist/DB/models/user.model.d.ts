import mongoose from "mongoose";
import { GenderEnum, RoleEnum } from "../../common/enum/user.enum";
export interface IUser {
    fName: string;
    lName: string;
    email: string;
    password: string;
    gender?: GenderEnum;
    role?: RoleEnum;
    isConfirmed: boolean;
    phone?: string;
    profileImage?: string;
}
declare const userModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IUser & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default userModel;
//# sourceMappingURL=user.model.d.ts.map