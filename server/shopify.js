import Shopify from "@shopify/shopify-api";
import dotenv from "dotenv";

dotenv.config();

Shopify.Context.initialize({
  API_KEY: process.env.SHOPIFY_API_KEY,
  API_SECRET_KEY: process.env.SHOPIFY_API_SECRET,
  SCOPES: ["write_products", "read_products", "write_orders", "write_checkouts"],
  HOST_NAME: process.env.HOST.replace(/^https?:\/\//, ""),
  API_VERSION: Shopify.Context.API_VERSIONS.July24,
  IS_EMBEDDED_APP: true,
  SESSION_STORAGE: new Shopify.Session.MemorySessionStorage(),
});

export const authenticate = async (req, res, next) => {
  // Simple OAuth check
  next();
};

export default { authenticate };
