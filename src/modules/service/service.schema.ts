import z from "zod";

export const ServiceSchema = z.object({
    name :z.string(),
    description:z.string().optional()
})