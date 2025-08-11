import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, UserCircle, LogOut } from 'lucide-react';
import useUserStore from '../../store/useUserStore';
import { api } from '../../services/api';
import { toast } from 'sonner';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout: logoutFromStore } = useUserStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.logout();
      logoutFromStore();
      toast.success('Logout realizado com sucesso!');
      navigate('/');
    } catch (error) {
      toast.error('Falha ao fazer logout.');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive ? 'bg-green-100 text-green-800' : 'text-gray-600 hover:bg-gray-100'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
      isActive ? 'bg-green-100 text-green-800' : 'text-gray-600 hover:bg-gray-50'
    }`;

  const authLinks = (
    <>
      <NavLink to="/perfil" className={navLinkClass}>
        <span className="hidden md:inline">Perfil</span>
        <UserCircle className="md:hidden w-5 h-5" />
      </NavLink>
      {user?.role === 'admin' && (
        <NavLink to="/admin/pedidos" className={navLinkClass}>Admin</NavLink>
      )}
      <button
        onClick={handleLogout}
        className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-200"
      >
        <span className="hidden md:inline">Logout</span>
        <LogOut className="md:hidden w-5 h-5" />
      </button>
    </>
  );

  const guestLinks = (
    <>
      <NavLink to="/login" className={navLinkClass}>Login</NavLink>
      <NavLink to="/register" className="btn-primary">Criar Conta</NavLink>
    </>
  );

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-green-700">FazendaFilomena</Link>
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/produtos" className={navLinkClass}>Produtos</NavLink>
            <NavLink to="/sobre" className={navLinkClass}>Sobre</NavLink>
            <NavLink to="/contato" className={navLinkClass}>Contato</NavLink>
            <NavLink to="/carrinho" className={navLinkClass}>Carrinho</NavLink>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            {user ? authLinks : guestLinks}
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-800"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-white border-t border-gray-200"
        >
          <NavLink to="/" className={mobileNavLinkClass}>Home</NavLink>
          <NavLink to="/produtos" className={mobileNavLinkClass}>Produtos</NavLink>
          <NavLink to="/sobre" className={mobileNavLinkClass}>Sobre</NavLink>
          <NavLink to="/contato" className={mobileNavLinkClass}>Contato</NavLink>
          <NavLink to="/carrinho" className={mobileNavLinkClass}>Carrinho</NavLink>
          <hr className="my-2" />
          {user ? (
            <>
              <NavLink to="/perfil" className={mobileNavLinkClass}>Perfil</NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin/pedidos" className={mobileNavLinkClass}>Admin</NavLink>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 rounded-lg text-base font-medium text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={mobileNavLinkClass}>Login</NavLink>
              <NavLink to="/register" className={mobileNavLinkClass}>Registrar</NavLink>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
};

export default Header;