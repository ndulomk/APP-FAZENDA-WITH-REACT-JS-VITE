import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, List, Users, BarChart2, Settings, Home } from 'lucide-react';

const adminNavLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Produtos', path: '/admin/produtos', icon: ShoppingBag },
    { name: 'Categorias', path: '/admin/categorias', icon: List },
    { name: 'Pedidos', path: '/admin/pedidos', icon: List },
    { name: 'Clientes', path: '/admin/clientes', icon: Users },
    { name: 'Relatórios', path: '/admin/relatorios', icon: BarChart2 },
    { name: 'Configurações', path: '/admin/configuracoes', icon: Settings },
];

const AdminLayout = () => {
    return (
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-gray-800 text-white flex flex-col">
                <div className="h-20 flex items-center justify-center text-2xl font-bold">Admin</div>
                <nav className="flex-1 px-2 py-4 space-y-2">
                    {adminNavLinks.map(link => (
                        <NavLink key={link.name} to={link.path} className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${isActive ? 'bg-gray-900' : 'hover:bg-gray-700'}`
                        }>
                            <link.icon size={20} />
                            <span>{link.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm p-4">
                    <h1 className="text-xl font-semibold">Painel Administrativo</h1>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;