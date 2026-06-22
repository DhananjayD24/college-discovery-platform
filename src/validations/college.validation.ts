import { z } from "zod";

export const collegeListQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().positive().max(50).default(10),

  search: z.string().default(""),

  location: z.string().default(""),

  minFees: z.coerce.number().nonnegative().default(0),

  maxFees: z.coerce.number().nonnegative().default(100000000),

  minRating: z.coerce.number().min(0).max(5).default(0),
});