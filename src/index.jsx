import React from "react";
import ReactDOM from "react-dom";
import App from "./App.jsx";
import PolarisProvider from "./PolarisProvider.jsx";

ReactDOM.render(
  <PolarisProvider>
    <App />
  </PolarisProvider>,
  document.getElementById("app")
);
