import React from "react";
import { Page, Card } from "@shopify/polaris";
import ProductPaymentSettings from "./components/ProductPaymentSettings.jsx";

export default function App() {
  return (
    <Page title="Product Payment Control">
      <Card sectioned>
        <ProductPaymentSettings />
      </Card>
    </Page>
  );
}
