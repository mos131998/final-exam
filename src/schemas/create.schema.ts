import z from "zod";

export const CreateSchema = z.object({
    HealthRecords: z.string().min(3),
    userId: z.number(),
    completed: z.boolean().default(false),
});

export type CreateSchema = z.infer<typeof CreateSchema>;
