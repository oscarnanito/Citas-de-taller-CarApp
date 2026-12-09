
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarProvider } from "./context/CarContext";
import CarsPage from "./pages/CarsPage";
import HistoryPage from "./pages/HistoryPage";

const App = () => {
  return (
    <BrowserRouter>
      <CarProvider>
        <Routes>
          <Route path="/" element={<CarsPage />} />
          <Route path="/historial" element={<HistoryPage />} />
        </Routes>
      </CarProvider>
    </BrowserRouter>
  );
};

export default App;
