import AdminLogin from "../pages/AdminLogin/AdminLogin";
import ProtectedAdminRoute from "../components/ProtectedAdminRoute/ProtectedAdminRoute";

import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Menu from "../pages/Menu/Menu";
import Contact from "../pages/Contact/Contact";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkout/Checkout";

import CustomerDashboard from "../pages/CustomerDashboard/CustomerDashboard";
import AdminDashboard from "../pages/AdminDashboard/AdminDashboard";

import MyOrders from "../pages/MyOrders/MyOrders";
import ChangePassword from "../pages/ChangePassword/ChangePassword";

import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";

function AppRoutes() {
return ( <Routes>


  {/* =========================
      HOME
  ========================== */}

  <Route
    path="/"
    element={
      <MainLayout>
        <Home />
      </MainLayout>
    }
  />


  {/* =========================
      ABOUT
  ========================== */}

  <Route
    path="/about"
    element={
      <MainLayout>
        <About />
      </MainLayout>
    }
  />


  {/* =========================
      MENU
  ========================== */}

  <Route
    path="/menu"
    element={
      <MainLayout>
        <Menu />
      </MainLayout>
    }
  />


  {/* =========================
      CONTACT
  ========================== */}

  <Route
    path="/contact"
    element={
      <MainLayout>
        <Contact />
      </MainLayout>
    }
  />


  {/* =========================
      CART
  ========================== */}

  <Route
    path="/cart"
    element={
      <MainLayout>
        <Cart />
      </MainLayout>
    }
  />


  {/* =========================
      CHECKOUT
  ========================== */}

  <Route
    path="/checkout"
    element={
      <MainLayout>
        <Checkout />
      </MainLayout>
    }
  />


  {/* =========================
      ORDER SUCCESS / RECEIPT
  ========================== */}

  <Route
    path="/order-success"
    element={
      <MainLayout>
        <OrderSuccess />
      </MainLayout>
    }
  />


  {/* =========================
      CUSTOMER DASHBOARD
  ========================== */}

  <Route
    path="/dashboard"
    element={
      <MainLayout>
        <CustomerDashboard />
      </MainLayout>
    }
  />


  {/* =========================
      MY ORDERS
  ========================== */}

  <Route
    path="/my-orders"
    element={
      <MainLayout>
        <MyOrders />
      </MainLayout>
    }
  />


  {/* =========================
      CHANGE PASSWORD
  ========================== */}

  <Route
    path="/change-password"
    element={
      <MainLayout>
        <ChangePassword />
      </MainLayout>
    }
  />


  {/* =========================
      CUSTOMER LOGIN
  ========================== */}

  <Route
    path="/login"
    element={
      <Login />
    }
  />


  {/* =========================
      CUSTOMER REGISTER
  ========================== */}

  <Route
    path="/register"
    element={
      <Register />
    }
  />


  {/* =========================
      ADMIN LOGIN
  ========================== */}

  <Route
    path="/admin/login"
    element={
      <AdminLogin />
    }
  />


  {/* =========================
      ADMIN DASHBOARD
  ========================== */}

  <Route
    path="/admin"
    element={
      <ProtectedAdminRoute>
        <AdminDashboard />
      </ProtectedAdminRoute>
    }
  />

</Routes>


);
}

export default AppRoutes;
