import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Cookies from 'js-cookie';
import { api } from './services/api';
import useUserStore from './store/useUserStore';
import ClientLayout from './client/ClientLayout';
import AdminLayout from './admin/AdminLayout';
import Home from './client/pages/Home';
import ProductDetails from './client/pages/ProductDetails';
import Cart from './client/pages/Cart';
import Checkout from './client/pages/Checkout';
import About from './client/pages/About';
import Contact from './client/pages/Contact';
import Login from './client/pages/Login';
import Register from './client/pages/Register';
import Profile from './client/pages/Profile';
import Dashboard from './admin/pages/Dashboard';
import AdminProducts from './admin/pages/AdminProducts';
import AdminCategories from './admin/pages/AdminCategories';
import AdminOrders from './admin/pages/AdminOrders';
import AdminCustomers from './admin/pages/AdminCustomers';
import AdminReports from './admin/pages/AdminReports';
import AdminSettings from './admin/pages/AdminSettings';
import ProductPage from './client/pages/ProductPage';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useUserStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, isAuthenticated } = useUserStore();
  return isAuthenticated && user && user.role === 'admin' ? children : <Navigate to="/admin/login" replace />;
};

const PublicLayout = () => (
  <div className="flex flex-col min-h-screen font-sans bg-gray-50">
    <main className="flex-grow">
      <Outlet />
    </main>
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const { checkAuth } = useUserStore();

  useEffect(() => {
    const initializeApp = async () => {
      try {
        if (Cookies.get('token')) {
          await checkAuth(); // Use checkAuth to validate session
        }
      } catch (error) {
        console.log('Nenhuma sessão ativa ou sessão expirada:', error);
      } finally {
        setLoading(false);
      }
    };
    initializeApp();
  }, [checkAuth]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">Carregando...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Toaster richColors position="top-center" />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/login" element={<Login adminMode={true} />} />
        </Route>
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<Home />} />
          <Route path="produtos" element={<ProductPage />} />
          <Route path="produtos/:id" element={<ProductDetails />} />
          <Route path="carrinho" element={<Cart />} />
          <Route path="sobre" element={<About />} />
          <Route path="contato" element={<Contact />} />
          <Route
            path="checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="perfil"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="produtos" element={<AdminProducts />} />
          <Route path="categorias" element={<AdminCategories />} />
          <Route path="pedidos" element={<AdminOrders />} />
          <Route path="clientes" element={<AdminCustomers />} />
          <Route path="relatorios" element={<AdminReports />} />
          <Route path="configuracoes" element={<AdminSettings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;