import { da } from "zod/locales";
import { prisma } from "../../db/prisma";

export class ProductService{
    static async create(businessId:number,data:any){
        return prisma.product.create({
            data:{
                ...data,
                businessId,
                images:data.images ||[]

            }
        })
    }
    static async update(productId:number,data:any){
        return prisma.product.update({
            where:{id:productId},
            ...data
        })
    }
    static async listMyBusiness(businessId:number){
        return prisma.product.findMany({
            where:{businessId}
        })
        
    }
}