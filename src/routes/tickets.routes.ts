import { Router, Request, Response } from "express";
import { tickets } from "../data/tickets";
import { createTicketSchema, updateTicketSchema } from "../schemas/ticket.schema";
import { Ticket } from "../types/ticket.type";

const router = Router();

/* GET all tickets */
router.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: tickets,
  });
});

/* GET single ticket */
router.get("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const ticket = tickets.find(i => i.id === id);

  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found",
    });
  }

  res.status(200).json({
    success: true,
    data: ticket,
  });
});

/* POST create ticket */
router.post("/", (req: Request, res: Response) => {
  const parsed = createTicketSchema.parse(req.body);

  const newId = tickets.length ? Math.max(...tickets.map(i => i.id)) + 1 : 1;

  const newTicket: Ticket = {
    id: newId,
    ...parsed,
  };

  tickets.push(newTicket);

  res.status(201).json({
    success: true,
    data: newTicket,
  });
});

/* PUT update ticket */
router.put("/:id", (req: Request, res: Response) => {
  const parsed = updateTicketSchema.parse(req.body);
  const id = Number(req.params.id);
  const ticket = tickets.find(i => i.id === id);

  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found",
    });
  }

  Object.assign(ticket, parsed);

  res.status(200).json({
    success: true,
    data: ticket,
  });
});

/* DELETE ticket */
router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = tickets.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found",
    });
  }

  tickets.splice(index, 1);

  res.status(204).send();
});

export default router;
