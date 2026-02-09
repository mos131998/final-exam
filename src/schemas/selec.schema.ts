import z from "zod";

export const CreateSchema = z.object({
    Unit: z.string(),
    Type: z.number(),
    Value: z.boolean()
});

export type CreateSchema = z.infer<typeof CreateSchema>;
