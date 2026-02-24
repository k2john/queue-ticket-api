import express from "express";
import ticketsRoutes from "./routes/tickets.routes";
import { logger } from "./middleware/logger";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api/tickets", ticketsRoutes);

/* error handler MUST be last */
app.use(errorHandler);

export default app;
