// src/components/Cart.js
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, ShoppingCart } from 'lucide-react';
import useCartStore from '../../store/useCartStore';
import { api } from '../../services/api';
import { toast } from 'sonner';
import useCurrency from '../../utils/useCurrency';
import Cookies from 'js-cookie';

const Cart = () => {
  const { 
    cart, 
    isLoading, 
    error,
    fetchCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal
  } = useCartStore();
  const navigate = useNavigate();
  const { setCurrency } = useCurrency();
  const [user, setUser] = useState(() => Cookies.get('user') ? JSON.parse(Cookies.get('user')) : null);
  const total = getTotal();

  useEffect(() => {
    const cookieUser = Cookies.get('user') ? JSON.parse(Cookies.get('user')) : null;
    setUser(cookieUser);
  }, []);

  useEffect(() => {
    if (user) {
      fetchCart();
    }
  }, [user, fetchCart]);


  const handleCheckout = async () => {
    if (!cart.length) {
      toast.error('O carrinho está vazio!');
      return;
    }

    try {
      // Redirect to login if not authenticated
      if (!user) {
        navigate('/login', { state: { from: '/carrinho' } });
        return;
      }

      // Create order payload
      const order = {
        orderItems: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
        total,
        status: 'pending',
        customerName: user.name,
        customerPhone: user.phone || '900000000', // Add phone to user model if needed
        deliveryAddress: '', // Add address collection in checkout flow
        notes: '', // Add notes field in checkout flow
      };

      // Create order in backend
      const response = await api.createOrder(order);
      const orderId = response.id || response.data.id;

      // Generate WhatsApp message
      const message = `Novo pedido #${orderId}\n\nCliente: ${user.name}\n\nItens:\n${cart
        .map((item) => `${item.name} - ${item.quantity}x ${setCurrency(item.price)}`)
        .join('\n')}\n\nTotal: ${setCurrency(total)}`;
      const phoneNumber = '+244925885405';
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

      // Clear cart
      await clearCart();
      
      toast.success('Pedido criado com sucesso! Redirecionando para o WhatsApp...');
      window.open(whatsappUrl, '_blank');
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.response?.data?.message || 'Erro ao processar o pedido. Por favor, tente novamente.');
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      toast.success('Item removido do carrinho');
    } catch (error) {
      await clearCart();
      console.log(error.response?.data?.message )
      // toast.error(error.response?.data?.message || 'Falha ao remover item');
    }
  };

  const handleUpdateQuantity = async (itemId, quantity) => {
    try {
      await updateQuantity(itemId, Math.max(1, quantity));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Falha ao atualizar quantidade');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Carrinho de Compras</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {cart.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">Seu carrinho está vazio.</p>
          <Link to="/produtos" className="btn-primary mt-4 inline-block">
            Continuar comprando
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          <div className="card overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold">Produto</th>
                  <th className="p-4 font-semibold">Quantidade</th>
                  <th className="p-4 font-semibold">Preço</th>
                  <th className="p-4 font-semibold">Total</th>
                  <th className="p-4 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 flex items-center gap-4">
                      {/* {item.image && (
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-16 h-16 object-cover rounded"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/placeholder-product.png';
                          }}
                        />
                      )} */}
                      <span>{item.name}</span>
                    </td>
                    <td className="p-4">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleUpdateQuantity(item.id, Number(e.target.value))}
                        className="w-16 px-2 py-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        disabled={isLoading}
                      />
                    </td>
                    <td className="p-4">{setCurrency(item.price)}</td>
                    <td className="p-4">{setCurrency(item.price * item.quantity)}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-600 hover:text-red-800"
                        disabled={isLoading}
                        aria-label="Remover item"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card flex justify-between items-center p-4">
            <p className="text-xl font-bold text-gray-800">
              Total: {setCurrency(total)}
            </p>
            <button
              onClick={handleCheckout}
              disabled={isLoading}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              <ShoppingCart size={20} />
              {isLoading ? 'Processando...' : 'Finalizar Compra'}
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Cart;