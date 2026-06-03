import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./ui/layouts/MainLayout";
import { DashboardPage } from "./ui/pages/DashboardPage";
import { LearnPage } from "./ui/pages/LearnPage";
import { ReviewPage } from "./ui/pages/ReviewPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/learn/:deckId" element={<LearnPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
