import { LoginSchema, RegisterSchema } from "./auth.schema";
import { AuthService } from "./auth.service";
import type{ Request, Response } from "express";

export class AuthController{
    static async Register(req:Request , res:Response){
        try{
            const data = RegisterSchema.parse(req.body);
            const result = await AuthService.Register(data.name,data.email,data.password);
            res.status(201).json(result);

        }catch(err:any){
            res.status(400).json({error:err.message});
        }
    }
    static async Login(req:Request , res:Response){
        try{
            const data = LoginSchema.parse(req.body);
            const result = await AuthService.Login(data.email,data.password);
            res.status(200).json(result);
        }catch(err:any){
            res.status(400).json({error:err.message});
        }
    }
}