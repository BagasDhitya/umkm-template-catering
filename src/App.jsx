import { BrowserRouter, Routes, Route } from "react-router-dom";
import LuxuryCatering from "./pages/luxury-catering";
import ModernMinimalist from "./pages/modern-minimalist";
import PlayfulLocal from "./pages/playful-local";
import WarmFriendly from "./pages/warm-friendly";
import Home from "./pages/main";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/luxury-catering" element={<LuxuryCatering />} />
        <Route path="/modern-minimalist" element={<ModernMinimalist />} />
        <Route path="/playful-local" element={<PlayfulLocal />} />
        <Route path="/warm-friendly" element={<WarmFriendly />} />
      </Routes>
    </BrowserRouter>
  );
}
