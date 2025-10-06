import { z } from 'zod';

const DirectionSchema = z.enum(["NORTH", "SOUTH", "EAST", "WEST"]);

const PlaceRobotSchema = z.object({
    x: z.number(),
    y: z.number(),
    direction: DirectionSchema.default("NORTH"),
});

const ResponseSchema = z.object({
    x: z.number().int().min(0).max(4),
    y: z.number().int().min(0).max(4),
    direction: DirectionSchema
  });


type Direction = z.infer<typeof DirectionSchema>;
type PlaceRobotDTO = z.infer<typeof PlaceRobotSchema>;
type ResponseDTO = z.infer<typeof ResponseSchema>;