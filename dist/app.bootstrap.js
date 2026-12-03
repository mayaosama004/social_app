"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = require("express-rate-limit");
const globalErorrHandling_js_1 = require("./common/utils/globalErorrHandling.js");
const auth_controller_js_1 = __importDefault(require("./modules/auth/auth.controller.js"));
const connectionDB_js_1 = __importDefault(require("./DB/connectionDB.js"));
const redis_connection_js_1 = __importDefault(require("./DB/redis.connection.js"));
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 3000;
const limiter = (0, express_rate_limit_1.rateLimit)({
    windowMs: 60 * 5 * 1000,
    limit: 20,
    message: {
        success: false,
        message: "Too many Request, Game Over... "
    }
});
const bootstrap = async () => {
    app.use(express_1.default.json(), (0, cors_1.default)(), (0, helmet_1.default)(), limiter);
    await (0, connectionDB_js_1.default)();
    await redis_connection_js_1.default.connect();
    app.get('/', (req, res, next) => {
        res.status(200).json({ message: "Hello on my App..." });
    });
    app.use('/auth', auth_controller_js_1.default);
    app.use("{/*demo}", (req, res, next) => {
        throw new globalErorrHandling_js_1.AppError(`Url:${req.originalUrl} with method:${req.method} not found`, 404);
        //res.status(404).json({message:`Url:${req.originalUrl} with method:${req.method} not found`})
    });
    app.use(globalErorrHandling_js_1.GlobalErrorHandling);
    app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
exports.default = bootstrap;
//# sourceMappingURL=app.bootstrap.js.map