import Shopify from "@shopify/shopify-api";

export async function getMetafields(productId) {
  const session = await Shopify.Utils.loadCurrentSession();
  const client = new Shopify.Clients.Rest(session.shop, session.accessToken);

  const response = await client.get({
    path: `products/${productId}/metafields`,
  });

  const cod = response.body.metafields.find(m => m.key === "cod_enabled")?.value === "true";
  const support = response.body.metafields.find(m => m.key === "require_support")?.value === "true";

  return { cod_enabled: cod, require_support: support };
}

export async function updateMetafields(productId, { cod_enabled, require_support }) {
  const session = await Shopify.Utils.loadCurrentSession();
  const client = new Shopify.Clients.Rest(session.shop, session.accessToken);

  if (cod_enabled !== undefined) {
    await client.post({
      path: `products/${productId}/metafields`,
      data: {
        metafield: {
          namespace: "payment_control",
          key: "cod_enabled",
          type: "boolean",
          value: cod_enabled,
        },
      },
      type: "application/json",
    });
  }

  if (require_support !== undefined) {
    await client.post({
      path: `products/${productId}/metafields`,
      data: {
        metafield: {
          namespace: "payment_control",
          key: "require_support",
          type: "boolean",
          value: require_support,
        },
      },
      type: "application/json",
    });
  }
}
