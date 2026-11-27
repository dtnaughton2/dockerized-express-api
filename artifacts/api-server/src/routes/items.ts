import { randomUUID } from "node:crypto";
import { Router, type IRouter } from "express";
import {
  CreateItemBody,
  UpdateItemBody,
  type Item,
} from "@workspace/api-zod";

const router: IRouter = Router();
const items = new Map<string, Item>();

router.get("/items", (_req, res) => {
  res.json({ items: Array.from(items.values()) });
});

router.post("/items", (req, res) => {
  const parsed = CreateItemBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid request body",
      details: parsed.error.flatten(),
    });
    return;
  }

  const item: Item = {
    id: randomUUID(),
    name: parsed.data.name.trim(),
    completed: false,
    createdAt: new Date(),
  };

  if (!item.name) {
    res.status(400).json({ error: "Name must not be empty" });
    return;
  }

  items.set(item.id, item);
  res.status(201).json(item);
});

router.get("/items/:id", (req, res) => {
  const item = items.get(req.params.id);

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  res.json(item);
});

router.patch("/items/:id", (req, res) => {
  const item = items.get(req.params.id);

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  const parsed = UpdateItemBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid request body",
      details: parsed.error.flatten(),
    });
    return;
  }

  const updated: Item = {
    ...item,
    ...parsed.data,
    name: parsed.data.name?.trim() ?? item.name,
  };

  if (!updated.name) {
    res.status(400).json({ error: "Name must not be empty" });
    return;
  }

  items.set(updated.id, updated);
  res.json(updated);
});

router.delete("/items/:id", (req, res) => {
  if (!items.delete(req.params.id)) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  res.status(204).end();
});

export default router;
