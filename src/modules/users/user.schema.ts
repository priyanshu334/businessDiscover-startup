import z from "zod";

export const PorfileSchema = z.object({
   city:z.string(),
   state:z.string(),
   country:z.string()
})

export const interestSchema = z.object({
    interests:z.array(z.string().min(3))
})