import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/example", (_req, res) => {
  res.json({ message: "Hello from the API" });
});

export default router;
