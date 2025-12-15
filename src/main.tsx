import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux"; // Импорт провайдера
import { store } from "./store/store"; // Импорт стора
import App from "./App.tsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

// PWA импорт (пока можно оставить закомментированным или как есть, если настроено)
// import { registerSW } from "virtual:pwa-register";
// if ("serviceWorker" in navigator) { registerSW(); }

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
