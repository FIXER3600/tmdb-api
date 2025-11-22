import { z } from "zod";

export const favoriteSchema = z.object({
  movieId: z.coerce.number().int(),
});
export type FavoriteInput = z.infer<typeof favoriteSchema>;

