import { Route, BrowserRouter as Router, Routes } from "react-router";
import "./App.css";
import SignUp from "./component/sign-up";
import { EcommerceProvider } from "./store/Ecomerce-store";
import Login from "./component/login";
import Dashboard from "./component/dashboard";
import { ProductProvider } from "./store/Product-provider";

function App() {
  return (
    <>
      <EcommerceProvider>
        <ProductProvider>
          <Router>
            <Routes>
              <Route path="/" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </Router>
        </ProductProvider>
      </EcommerceProvider>
    </>
  );
}

export default App;
