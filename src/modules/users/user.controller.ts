import  type{ Response } from "express";
import { UserService } from "./user.service";
import { interestSchema, PorfileSchema } from "./user.schema";
import type { AuthRequest } from "../../middleware/auth.middleware";

export class UserController {
  static async updateProfile(req: AuthRequest, res: Response) {
    try {
      const data = PorfileSchema.parse(req.body);
      const profile = await UserService.upsertProfile(req.userId!, data);
      res.json(profile);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }

  static async setInterests(req: AuthRequest, res: Response) {
    try {
      const { interests } = interestSchema.parse(req.body);
      await UserService.SetInterest(req.userId!, interests);
      res.json({ success: true });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  }

  static async me(req: AuthRequest, res: Response) {
    const user = await UserService.getMe(req.userId!);
    res.json(user);
  }
}
