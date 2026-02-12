import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import SignUp from "./component/sign-up";
import Login from "./component/login";
import Dashboard from "./component/dashboard";
import Cart from "./component/cart";
import Profile from "./component/profile";
import AdminOrders from "./component/admin-orders";

import { EcommerceProvider } from "./store/Ecomerce-store";
import { ProductProvider } from "./store/Product-provider";
import { CartProvider } from "./store/cart-context";

import AppLayout from "./component/app-layout";
import MyOrders from "./component/my-order";

function App() {
  return (
    <EcommerceProvider>
      <ProductProvider>
        <CartProvider>
          <Router>
            <Routes>
              <Route path="/" element={<SignUp />} />
              <Route path="/login" element={<Login />} />

              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/orders" element={<MyOrders />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
              </Route>
            </Routes>
          </Router>
        </CartProvider>
      </ProductProvider>
    </EcommerceProvider>
  );
}

export default App;
