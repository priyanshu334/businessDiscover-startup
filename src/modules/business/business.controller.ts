import type { AuthRequest } from "../../middleware/auth.middleware";
import { CreateBusinessSchema, locationSchema } from "./business.schema";
import { BusinessService } from "./business.service";
import type { Response } from "express";

export class BusinessController{
    static async Create(req:AuthRequest,res:Response){
        try{
            const data = CreateBusinessSchema.parse(req.body)
            const business = await BusinessService.createBusiness(req.userId!, data)
            res.json(business)
        }catch{
            res.status(400).json({err:"error"})
        }
    }

    static async addLocation(req:AuthRequest ,res:Response){
        try{
   const data = locationSchema.parse(req.body)
        const businessId = Number(req.params.id);
        const request = await BusinessService.AddLocaion(businessId,data)
        res.json(request)

        }catch(e:any){
            res.status(400).json({error:e.message})
        }
     
    }
    static async MyBusiness(req:AuthRequest,res:Response){
        const business = await BusinessService.getMyBusiness(req.userId!)
        res.json(business)
    }
}