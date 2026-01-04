import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import shopify from "./shopify.js";
import productRoutes from "./routes/products.js";
import webhookRoutes from "./routes/webhook.js";

dotenv.config();
const app = express();

app.use(bodyParser.json());
app.use(shopify.authenticate); // OAuth Middleware

app.use("/products", productRoutes);
app.use("/webhooks", webhookRoutes);

app.get("/", (req, res) => res.send("Shopify Payment Control App Running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
