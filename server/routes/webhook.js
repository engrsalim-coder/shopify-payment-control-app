import express from "express";
import { updateMetafields } from "../utils/metafields.js";

const router = express.Router();

router.post("/product-updated", async (req, res) => {
  const product = req.body;
  await updateMetafields(product.id, product.metafields || {});
  res.status(200).send("OK");
});

router.post("/app-uninstalled", async (req, res) => {
  // Cleanup logic
  console.log("App uninstalled, cleaning up...");
  res.status(200).send("OK");
});

export default router;
