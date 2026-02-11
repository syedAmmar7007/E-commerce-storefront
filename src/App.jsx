import { Route, BrowserRouter as Router, Routes } from "react-router";
import "./App.css";

import SignUp from "./component/sign-up";
import Login from "./component/login";
import Dashboard from "./component/dashboard";
import Cart from "./component/cart";
import Header from "./component/header";

import { EcommerceProvider } from "./store/Ecomerce-store";
import { ProductProvider } from "./store/Product-provider";
import { CartProvider } from "./store/cart-context";
import AppLayout from "./component/app-layout";

function App() {
  return (
    <EcommerceProvider>
      <ProductProvider>
        <CartProvider>
          <Router>
            <Routes>
              {/* Auth routes (NO HEADER) */}
              <Route path="/" element={<SignUp />} />
              <Route path="/login" element={<Login />} />

              {/* App routes (WITH HEADER) */}
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/cart" element={<Cart />} />
              </Route>
            </Routes>
          </Router>
        </CartProvider>
      </ProductProvider>
    </EcommerceProvider>
  );
}

export default App;
