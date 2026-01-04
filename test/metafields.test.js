import { getMetafields, updateMetafields } from "../server/utils/metafields.js";

describe("Metafields Utility", () => {
  it("should return correct metafield structure", async () => {
    const meta = await getMetafields(123456);
    expect(meta).toEqual(expect.objectContaining({ cod_enabled: expect.any(Boolean), require_support: expect.any(Boolean) }));
  });
});
