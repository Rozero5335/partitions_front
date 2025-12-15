import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import PartitionsPage from "./pages/PartitionsPage";
import PartitionDetailPage from "./pages/PartitionDetailPage";
import { ROUTES } from "./Routes";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PARTITIONS} element={<PartitionsPage />} />
          <Route
            path={ROUTES.PARTITION_DETAIL}
            element={<PartitionDetailPage />}
          />
          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
