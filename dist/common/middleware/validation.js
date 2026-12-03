"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Validation = void 0;
const globalErorrHandling_js_1 = require("../utils/globalErorrHandling.js");
const Validation = (schema) => {
    return async (req, res, next) => {
        const ErrorResults = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key])
                continue;
            const result = schema[key].safeParse(req[key]);
            if (!result.success) {
                ErrorResults.push(result.error.message);
            }
        }
        if (ErrorResults.length > 0) {
            throw new globalErorrHandling_js_1.AppError(JSON.parse(ErrorResults.join(", ")), 400);
        }
        next();
    };
};
exports.Validation = Validation;
//# sourceMappingURL=validation.js.map