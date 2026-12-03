import { Response, NextFunction } from "express";
import { AuthRequest } from "../../common/middleware/auth.middleware";
import { UserService } from "./user.service";

const userService = new UserService();

export class UserController {
getProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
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
  } catch (err) {
    next(err);
  }
};
  updateProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const data = await userService.updateProfile(req.user!.id, req.body);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

toggleFollow = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const targetUserId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    if (!targetUserId) {
      res.status(400).json({ success: false, message: "Target user id is required" });
      return;
    }

    const data = await userService.toggleFollow(req.user!.id, targetUserId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

  searchUsers = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const q = String(req.query.q || "");
      const data = await userService.searchUsers(q, req.user!.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

  getSuggestions = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const data = await userService.getSuggestions(req.user!.id);
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };

  updatePrivacy = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const data = await userService.updatePrivacy(req.user!.id, Boolean(req.body.isPrivate));
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  };
}