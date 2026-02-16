import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import DrinkPage from "./Pages/DrinkPage";
import CateringPage from "./Pages/CateringPage";
import HookahMenuPage from "./Pages/Hookhapage";
import MenuPage from "./Pages/MenuPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/drink" element={<DrinkPage />} />
        <Route path="/catering" element={<CateringPage />} />
        <Route path="/hookah" element={<HookahMenuPage />} />
        <Route path="/Menu" element={<MenuPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
