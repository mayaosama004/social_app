"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.privacySettingsSchema = exports.updateProfileSchema = void 0;
const zod_1 = require("zod");
exports.updateProfileSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).max(100).optional(),
        bio: zod_1.z.string().max(250).optional(),
        avatar: zod_1.z.string().url().optional(),
    }),
});
exports.privacySettingsSchema = zod_1.z.object({
    body: zod_1.z.object({
        isPrivate: zod_1.z.boolean(),
    }),
});
//# sourceMappingURL=user.validation.js.map