import { prisma } from "../../db/prisma";

export class UserService{
    static async upsertProfile(userId:number,data:any){
        return prisma.userProfile.upsert({
            where:{userId},
            update:data,
            create:{
                ...data,
                userId
            }

        })
        
    }
    static async SetInterest(userId:number,interest:string[]){
        await prisma.interest.deleteMany({
            where:{userId}
        })
        const data = interest.map((name)=>({
            name,
            userId
        }))
        return prisma.interest.createMany({data})
    }
      static async getMe(userId: number) {
    return prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile:true,
        interests:true
      
      },
    });
  }

}