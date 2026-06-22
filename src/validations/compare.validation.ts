import { z } from "zod";

export const compareCollegesSchema = z.object({
  ids: z
    .string()
    .min(1)
    .transform((value) => value.split(","))
    .refine(
      (ids) => ids.length >= 2 && ids.length <= 3,
      {
        message:
          "You must compare between 2 or 3 colleges",
      }
    ),
});