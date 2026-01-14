import { prisma } from "../../db/prisma";

export class SearchService {
  static async search(query: string, city?: string, state?: string) {
    const businessWhere: any = {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
        { category: { contains: query, mode: "insensitive" } },
      ],
    };

    if (city || state) {
      businessWhere.location = {
        ...(city && { city: { equals: city, mode: "insensitive" } }),
        ...(state && { state: { equals: state, mode: "insensitive" } }),
      };
    }

    const businesses = await prisma.business.findMany({
      where: businessWhere,
      include: {
        location: true,
        products: {
          where: { name: { contains: query, mode: "insensitive" } },
        },
        services: {
          where: { name: { contains: query, mode: "insensitive" } },
        },
      },
    });

    return businesses;
  }
}
