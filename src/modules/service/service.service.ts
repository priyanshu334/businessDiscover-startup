import { prisma } from "../../db/prisma";

export class ServiceService {
  static async create(businessId: number, data: any) {
    return prisma.service.create({
      data: {
        ...data,
        businessId,
      },
    });
  }

  static async listByBusiness(businessId: number) {
    return prisma.service.findMany({
      where: { businessId },
    });
  }
}
