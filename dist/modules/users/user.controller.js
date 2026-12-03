"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_service_1 = require("./user.service");
const userService = new user_service_1.UserService();
class UserController {
    getProfile = async (req, res, next) => {
        try {
            const targetUserId = Array.isArray(req.params.id)
                ? req.params.id[0]
                : req.params.id;
            if (!targetUserId) {
                res.status(400).json({ success: false, message: "User id is required" });
                return;
            }
            const data = await userService.getProfile(targetUserId, req.user?.id);
            res.status(200).json({ success: true, data });
        }
        catch (err) {
            next(err);
        }
    };
    updateProfile = async (req, res, next) => {
        try {
            const data = await userService.updateProfile(req.user.id, req.body);
            res.status(200).json({ success: true, data });
        }
        catch (err) {
            next(err);
        }
    };
    toggleFollow = async (req, res, next) => {
        try {
            const targetUserId = Array.isArray(req.params.id)
                ? req.params.id[0]
                : req.params.id;
            if (!targetUserId) {
                res.status(400).json({ success: false, message: "Target user id is required" });
                return;
            }
            const data = await userService.toggleFollow(req.user.id, targetUserId);
            res.status(200).json({ success: true, data });
        }
        catch (err) {
            next(err);
        }
    };
    searchUsers = async (req, res, next) => {
        try {
            const q = String(req.query.q || "");
            const data = await userService.searchUsers(q, req.user.id);
            res.status(200).json({ success: true, data });
        }
        catch (err) {
            next(err);
        }
    };
    getSuggestions = async (req, res, next) => {
        try {
            const data = await userService.getSuggestions(req.user.id);
            res.status(200).json({ success: true, data });
        }
        catch (err) {
            next(err);
        }
    };
    updatePrivacy = async (req, res, next) => {
        try {
            const data = await userService.updatePrivacy(req.user.id, Boolean(req.body.isPrivate));
            res.status(200).json({ success: true, data });
        }
        catch (err) {
            next(err);
        }
    };
}
exports.UserController = UserController;
//# sourceMappingURL=user.controller.js.map