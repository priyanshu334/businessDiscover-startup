import type { AuthRequest } from "../../middleware/auth.middleware";
import { CreateProductShema, updateProductSchema } from "./product.schema";
import { ProductService } from "./product.service";
import type { Response } from "express";
export class ProductController{
    static async create(req:AuthRequest,res:Response){
        try{
            const BusinessId = Number(req.params.businessId)
            const data = CreateProductShema.parse(req.body)
            const product = await ProductService.create(BusinessId,data);
            res.json(product)
        }catch(e:any){
              res.status(400).json({msg:e.message})
        }
    }
    static async update(req:AuthRequest,res:Response){
        try{
            const productId = Number(req.params.productId)
            const data = updateProductSchema.parse(req.body)
            const product = await  ProductService.update(productId,data)
            res.json(product)
        }
        catch(e:any){
            res.status(400).json({msg:e.message})
        }
    }
    static async list(req:AuthRequest,res:Response){
        const businessId = Number(req.params.businessId)
        const products = await ProductService.listMyBusiness(businessId)
        res.json(products)
    }
}