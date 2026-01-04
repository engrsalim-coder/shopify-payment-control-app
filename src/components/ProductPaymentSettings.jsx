import React, { useState, useEffect } from "react";
import { FormLayout, Checkbox, Button, Banner } from "@shopify/polaris";
import axios from "axios";

export default function ProductPaymentSettings() {
  const productId = new URLSearchParams(window.location.search).get("product_id");
  const [codEnabled, setCodEnabled] = useState(false);
  const [requireSupport, setRequireSupport] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      const res = await axios.get(`/products/${productId}`);
      setCodEnabled(res.data.cod_enabled);
      setRequireSupport(res.data.require_support);
    }
    fetchSettings();
  }, [productId]);

  const saveSettings = async () => {
    await axios.post(`/products/${productId}`, { cod_enabled: codEnabled, require_support: requireSupport });
    setSuccess(true);
  };

  return (
    <FormLayout>
      {success && <Banner title="Settings saved" status="success" />}
      <Checkbox label="Enable Cash On Delivery" checked={codEnabled} onChange={setCodEnabled} />
      <Checkbox label="Require Support Approval" checked={requireSupport} onChange={setRequireSupport} />
      <Button primary onClick={saveSettings}>Save Settings</Button>
    </FormLayout>
  );
}
