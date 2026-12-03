import * as z from "zod";
import { GenderEnum } from "../../common/enum/user.enum.js";
export declare const signUpSchema: {
    body: z.ZodObject<{
        fName: z.ZodString;
        lName: z.ZodString;
        email: z.ZodString;
        password: z.ZodString;
        cpassword: z.ZodString;
        gender: z.ZodOptional<z.ZodEnum<typeof GenderEnum>>;
        phone: z.ZodString;
    }, z.core.$strict>;
};
//# sourceMappingURL=auth.validation.d.ts.map