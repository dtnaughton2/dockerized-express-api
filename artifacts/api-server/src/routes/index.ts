import { Router, type IRouter } from "express";
import healthRouter from "./health";
import itemsRouter from "./items";
import exampleRouter from "./example";

const router: IRouter = Router();

router.use(healthRouter);
router.use(itemsRouter);
router.use(exampleRouter);

router.use((_req, res) => {
  res.status(404).json({ error: "API route not found" });
});

export default router;
