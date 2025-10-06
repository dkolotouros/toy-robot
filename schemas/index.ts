import { z } from 'zod';

const DirectionSchema = z.enum(["NORTH", "SOUTH", "EAST", "WEST"]);

const PlaceRobotSchema = z.object({
    x: z.number(),
    y: z.number(),
    direction: DirectionSchema.default("NORTH"),
});

type Direction = z.infer<typeof DirectionSchema>;
type PlaceRobotDTO = z.infer<typeof PlaceRobotSchema>;