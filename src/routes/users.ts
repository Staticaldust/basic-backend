import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json(["user1", "user2"]);
});

router.post("/", (req, res) => {
  res.json({ created: true });
});

export default router;
