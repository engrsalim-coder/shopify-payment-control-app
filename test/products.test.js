import { getMetafields, updateMetafields } from "../server/utils/metafields.js";

test("fetch product metafields", async () => {
  const meta = await getMetafields(123456);
  expect(meta).toHaveProperty("cod_enabled");
  expect(meta).toHaveProperty("require_support");
});

test("update product metafields", async () => {
  await updateMetafields(123456, { cod_enabled: true, require_support: false });
});
