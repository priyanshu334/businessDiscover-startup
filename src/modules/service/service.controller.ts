import type { AuthRequest } from "../../middleware/auth.middleware";
import { ServiceSchema } from "./service.schema";
import { ServiceService } from "./service.service";
import type { Response } from "express";


export class ServiceController{
    static async Create(req:AuthRequest,res:Response){
        try{
            const businessId = Number(req.params.businessId);
            const data = ServiceSchema.parse(req.body)
            const service = await ServiceService.create(businessId,data)
            res.json(service)
        }catch(err:any){
            res.status(400).json({"message":err.message})
        }
    }
    static async list(req:AuthRequest,res:Response){
        const businessId = Number(req.params.businessId)
        const data = ServiceService.listByBusiness(businessId)
        res.json(data)
    }
}