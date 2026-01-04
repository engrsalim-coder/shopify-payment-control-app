import express from "express";
import { getMetafields, updateMetafields } from "../utils/metafields.js";

const router = express.Router();

// Get product payment settings
router.get("/:productId", async (req, res) => {
  const { productId } = req.params;
  const metafields = await getMetafields(productId);
  res.json(metafields);
});

// Update product payment settings
router.post("/:productId", async (req, res) => {
  const { productId } = req.params;
  const { cod_enabled, require_support } = req.body;
  await updateMetafields(productId, { cod_enabled, require_support });
  res.json({ success: true });
});

export default router;
