import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SignupSuccess from "./pages/SignupSuccess";
import BuyerHome from "./pages/BuyerHome";
import SellerHome from "./pages/SellerHome";
import AddProperty from "./pages/AddProperty";
import MyProperties from "./pages/MyProperties";
import Wishlist from "./pages/Wishlist";
import IntroHome from "./pages/IntroHome";
import Dashboard from "./pages/Dashboard";
import Updateproperty from "./pages/Updateproperty"

import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";

function App() {
  const location = useLocation();

  return (
    <div className="max-w-[1440px] mx-auto bg-white">

      {/* Header only if NOT intro page */}
      {location.pathname !== "/" && <Header />}

      <Routes>
        <Route path="/update-property/:id" element={<Updateproperty />} />
        <Route path="/" element={<IntroHome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/property/:id" element={<PropertyDetails />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup-success" element={<SignupSuccess />} />

        <Route path="/buyer-home" element={<BuyerHome />} />
        <Route path="/seller-home" element={<SellerHome />} />
        <Route path="/add-property" element={<AddProperty />} />
        <Route path="/my-properties" element={<MyProperties />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;