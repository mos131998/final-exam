import z from "zod";

export const registerSchema = z.object({
    username: z.string().min(3),
    password: z.string().min(3),
    role: z.enum(["DOCTOR", "PATIENT"])
})


export type RegisterSchema = z.infer<typeof registerSchema>


export const loginSchema = z.object({
    username: z.string().min(3),
    password: z.string().min(3),
})

export type loginSchema = z.infer<typeof loginSchema>