import { z } from "zod";

export const createTicketSchema = z.object({
  name: z.string().trim().min(2),
  concern: z.string().trim().min(2),
  status: z.enum(["waiting", "served"]),
});

export const updateTicketSchema = createTicketSchema.partial();
