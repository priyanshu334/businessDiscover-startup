import z from "zod";

export const CreateProductShema = z.object({
    name:z.string().min(2),
    description:z.string().optional(),
    price:z.number().positive(),
    images:z.array(z.string()).optional()
})

export const updateProductSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  available: z.boolean().optional(),
});