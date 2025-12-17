import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import PartitionsPage from "./pages/PartitionsPage";
import PartitionDetailPage from "./pages/PartitionDetailPage";
import { ROUTES } from "./Routes";

// Должно совпадать с тем, что в vite.config.ts
const REPO_NAME = "partition-frontend";
const BASE_PATH = import.meta.env.PROD ? `/${REPO_NAME}/` : "/";

function App() {
  return (
    // basename — ключевой момент, чтобы роутинг работал на GitHub Pages
    <BrowserRouter basename={BASE_PATH}>
      <Header />
      <main>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PARTITIONS} element={<PartitionsPage />} />
          <Route
            path={ROUTES.PARTITION_DETAIL}
            element={<PartitionDetailPage />}
          />
          {/* Fallback для неизвестных путей */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
