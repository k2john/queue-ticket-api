export type Status = "waiting" | "served";

export interface Ticket {
  id: number;
  name: string;
  concern: string;
  status: Status;
}
