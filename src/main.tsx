import { createRoot } from "react-dom/client"
import { StrictMode } from "react";
import "./assets/css/global.css"

import RouterConfig from "./router/RouterConfig";
import { Provider } from "react-redux";
import store from "./lib/store/store";

// JSX html
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterConfig />
    </Provider>
  </StrictMode>,
);