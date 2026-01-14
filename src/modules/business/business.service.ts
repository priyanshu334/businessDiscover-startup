import { prisma } from "../../db/prisma";

export class BusinessService{
    static async createBusiness(ownerId:number,data:any){
        return prisma.business.create({
            data:{
                ...data,
                ownerId,

            }
        })
    }
        static async AddLocaion(businessId:number,location:any){
            return prisma.location.create({
                data:{
                    ...location,
                    businessId
                }
            })
        }

        static async getMyBusiness(ownerId:number){
            return prisma.business.findMany({
                where:{ownerId},
                include:{location:true}
            })
        }
}