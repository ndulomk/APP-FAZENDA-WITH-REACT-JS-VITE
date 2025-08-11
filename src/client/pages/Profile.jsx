// client/src/pages/Profile.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { api } from '../../services/api';
import useUserStore from '../../store/useUserStore';
import { User, Mail, Phone, Calendar, Shield, ShoppingBag, LogOut } from 'lucide-react';
import Cookies from 'js-cookie';

const Profile = () => {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  console.log(user)
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.getOrdersByUser(user.id);
        console.log(response)
        setOrders(response.data.data || []);
      } catch (error) {
        toast.error(error.message || 'Falha ao carregar pedidos.');
        console.error('[Profile Orders Error]', error);
      } finally {
        setLoadingOrders(false);
      }
    };

    if (user) {
      fetchOrders();
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    try {
      await api.logout();
      logout();
      toast.success('Desconectado com sucesso!');
      navigate('/login');
    } catch (error) {
      toast.error(error.message || 'Falha ao desconectar.');
      console.error('[Logout Error]', error);
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">Carregando perfil...</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Meu Perfil</h1>
        <p className="text-gray-600 mt-2">Gerencie suas informações e veja o histórico de pedidos.</p>
      </div>
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8">
          <div className="flex-shrink-0 mb-6 md:mb-0">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-5xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="w-full">
            <h2 className="text-3xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-lg text-green-600 font-semibold capitalize">{user.role === 'admin' ? 'Administrador' : 'Cliente'}</p>
            <div className="mt-6 border-t border-gray-200 pt-6">
              <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <Mail className="w-4 h-4 mr-2" /> Email
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.email}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <Phone className="w-4 h-4 mr-2" /> Telefone
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.phone || 'Não informado'}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" /> Membro Desde
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">{new Date(user.createdAt).toLocaleDateString('pt-BR')}</dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500 flex items-center">
                    <Shield className="w-4 h-4 mr-2" /> Função
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 capitalize">{user.role === 'admin' ? 'Administrador' : 'Cliente'}</dd>
                </div>
              </dl>
            </div>
            <button
              onClick={handleLogout}
              className="mt-6 w-full flex justify-center py-3 px-4 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all"
            >
              <LogOut className="h-5 w-5 mr-2" />
              Sair
            </button>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Histórico de Pedidos</h2>
        {loadingOrders ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin h-8 w-8 text-green-600" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </div>
        ) : orders.length === 0 ? (
          <p className="text-gray-600">Nenhum pedido encontrado.</p>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <ShoppingBag className="h-6 w-6 text-green-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-500">Pedido #{order.id}</p>
                      <p className="text-sm text-gray-900">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 text-sm font-semibold rounded-full ${
                      order.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : order.status === 'cancelled'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {order.status === 'pending'
                      ? 'Pendente'
                      : order.status === 'confirmed'
                      ? 'Confirmado'
                      : order.status === 'completed'
                      ? 'Concluído'
                      : 'Cancelado'}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500">Total: R${order.totalAmount.toFixed(2)}</p>
                  <p className="text-sm text-gray-900">{order.customerName}</p>
                  <p className="text-sm text-gray-900">{order.customerPhone}</p>
                  {order.deliveryAddress && (
                    <p className="text-sm text-gray-900">Endereço: {order.deliveryAddress}</p>
                  )}
                  {order.notes && <p className="text-sm text-gray-900">Notas: {order.notes}</p>}
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-500">Itens</h3>
                  <ul className="mt-2 divide-y divide-gray-200">
                    {order.orderItems.map((item) => (
                      <li key={item.id} className="py-2 flex justify-between">
                        <span className="text-sm text-gray-900">Produto ID: {item.productId}</span>
                        <span className="text-sm text-gray-900">
                          {item.quantity} x AOA {item.unitPrice.toFixed(2)} = AOA {item.subtotal.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Profile;