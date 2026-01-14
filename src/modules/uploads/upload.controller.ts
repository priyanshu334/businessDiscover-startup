import type { AuthRequest } from "../../middleware/auth.middleware";
import type { Response } from "express";
import { UploadService } from "./upload.service";
export class UploadController{
    static async upload(req:AuthRequest,res:Response){
        if(!req.file){
            return res.status(400).json({error:"No file upload"})
        }
        const folder = req.query.folder?.toString() || "general"
        const imageUrl = await UploadService.uploadImage(
            req.file.buffer!,
            folder
        )
        res.json({url:imageUrl})
    }
}