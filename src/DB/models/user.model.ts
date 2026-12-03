import mongoose from "mongoose";
import { GenderEnum, RoleEnum } from "../../common/enum/user.enum";


export interface IUser{
    fName: string,
    lName: string,
    email: string,
    password: string,
    gender?: GenderEnum,
    role? : RoleEnum,
    isConfirmed: boolean,
    phone?: string,
    profileImage?:string
}

const userSchema = new mongoose.Schema<IUser>({
    fName:{type: String, trim:true, minlength: 3, maxlength:20, required: true},
    lName:{type: String, trim:true, minlength: 3, maxlength:20, required: true},
    email:{type: String, trim:true,unique: true, required: true},
    password:{type: String, trim:true, required: true},
    gender:{type: String, enum:[GenderEnum.female,GenderEnum.male],default:GenderEnum.male},
    role:{type: String, enum:[RoleEnum.user,RoleEnum.admin],default:RoleEnum.user},
    phone: String,
    profileImage: String,
    isConfirmed:Boolean,

},{
    timestamps:true,
    strictQuery:true
}) 


const userModel= mongoose.models.User || mongoose.model<IUser>("User", userSchema)
export default userModel