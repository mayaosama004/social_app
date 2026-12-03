import { Request, Response, NextFunction } from "express"
import { ZodType } from "zod"
import { signUpSchema } from "../../modules/auth/auth.validation.js";
import { AppError } from "../utils/globalErorrHandling.js";

type ReqType = keyof Request;
type SchemaType = Partial<Record<ReqType,ZodType>>


export const Validation = (schema:SchemaType)=>{
    return async(req:Request, res:Response, next:NextFunction)=>{
    
        const ErrorResults=[]
        for (const key of Object.keys(schema)as ReqType[]) {

        

        if(!schema[key]) continue
            const result = schema[key].safeParse(req[key])
        if(!result.success){
            ErrorResults.push(result.error.message)
        }
        }
        if (ErrorResults.length>0) {
            throw new AppError(JSON.parse(ErrorResults.join(", ")),400)
        }
        next()
    }
}