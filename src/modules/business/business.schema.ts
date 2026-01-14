import z, { email } from "zod";

export const CreateBusinessSchema = z.object({
    name:z.string().min(1,"Business name is required"),
    description:z.string().min(1,"Description is required"),
    category:z.string().min(1,"Category is required"),
    phone:z.string().optional(),
    email:z.string().email("Invalid email address").optional(),
})

export const locationSchema = z.object({
    address:z.string(),
    city:z.string(),
    state:z.string(),
    country:z.string(),
    latitude:z.string(),
    longitude:z.string()

})