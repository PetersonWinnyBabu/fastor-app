import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Otp from "./pages/Otp.jsx";
import RestaurantList from "./pages/RestaurantList.jsx";
import RestaurantDetail from "./pages/RestaurantDetail.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/list" element={<RestaurantList />} />
        <Route path="/details/:id" element={<RestaurantDetail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
