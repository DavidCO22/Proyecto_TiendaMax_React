import { Route, Routes } from "react-router-dom"
import ProtectedRoute from "./auth/ProtectedRoute"

import Home from "./pages/Home"
import Login from "./pages/Login"
import AdminPage from "./pages/AdminPage"
import MainLayout from "./layout/MainLayout"
import MainProductPage from "./pages/MainProductPage"
import Products from "./pages/ProductsPage/Products"


function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/categorias" element={<MainProductPage />} />
          <Route path="/" element={<h1>hola</h1>} />
          <Route path="/products/:categoryName" element={<Products />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
