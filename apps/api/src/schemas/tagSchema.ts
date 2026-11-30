import * as z from "zod";

export const tagSchema = z.object({
  name: z.string().nonempty(),
});

export type TagType = z.infer<typeof tagSchema>;
