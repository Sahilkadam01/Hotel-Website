import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import FirstHotel from "../pages/FirstHotel/FirstHotel";
import SecondHotel from "../pages/SecondHotel/SecondHotel";
import ThirdHotel from "../pages/ThirdHotel/ThirdHotel";
import FourthHotel from "../pages/FourthHotel/FourthHotel";



export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/hotel-paradise" element={<FirstHotel/>} />
        <Route path="/ocean-breeze" element={<SecondHotel />} />
        <Route path="/royal-palace" element={<ThirdHotel />} />
        <Route path="/grand-view" element={<FourthHotel />} />


      </Route>
    </Routes>
  );
}