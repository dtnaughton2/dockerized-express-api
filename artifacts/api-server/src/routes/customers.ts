import { Router, type IRouter } from "express";

type Customer = {
  id: string;
  name: string;
  email: string;
};

const router: IRouter = Router();
const customers: Customer[] = [
  {
    id: "cus_1001",
    name: "Avery Johnson",
    email: "avery.johnson@example.com",
  },
  {
    id: "cus_1002",
    name: "Morgan Lee",
    email: "morgan.lee@example.com",
  },
  {
    id: "cus_1003",
    name: "Riley Patel",
    email: "riley.patel@example.com",
  },
];

router.get("/customers/:id", (req, res) => {
  const customer = customers.find(({ id }) => id === req.params.id);

  if (!customer) {
    res.status(404).json({ error: "Customer not found" });
    return;
  }

  res.json(customer);
});

export default router;
