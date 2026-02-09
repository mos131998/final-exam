import z from "zod";

export const TodoSchema = z.object({
    HealthRecords: z.string().min(3),
    userId: z.number(),
    completed: z.boolean().default(false),
});

export type TodoSchema = z.infer<typeof TodoSchema>;
