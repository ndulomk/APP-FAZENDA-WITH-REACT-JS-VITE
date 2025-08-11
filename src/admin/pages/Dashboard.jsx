import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';
import Chart from 'react-apexcharts';
import { apiClient } from '../../services/api';
import { toast } from 'sonner';
import useCurrency from '../../utils/useCurrency';

// Componente para os cards de estatísticas
const StatCard = ({ title, value, icon, color, subtext, loading }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-4 border border-gray-200">
        <div className={`p-4 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-xl font-bold text-gray-800">
                {loading ? '...' : value}
            </p>
            <p className="text-sm text-gray-500">{title}</p>
            {subtext && <p className="text-xs text-green-600 mt-1">{subtext}</p>}
        </div>
    </motion.div>
);

// Componente para as caixas do Bento Grid
const BentoBox = ({ children, className = '' }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`bg-white p-6 rounded-xl shadow-lg border border-gray-200 ${className}`}
    >
        {children}
    </motion.div>
);

// Componente principal do Dashboard
const Dashboard = () => {
    const [dashboardData, setDashboardData] = useState({
        totalSales: 0,
        totalOrders: 0,
        newCustomers: 0,
        activeProducts: 0,
        recentOrders: [],
        salesData: []
    });
    const [loading, setLoading] = useState(true);
    const { setCurrency } = useCurrency();

    // Função para calcular os dados de vendas mensais com base nos pedidos
    const calculateMonthlySales = (orders) => {
        const monthlySales = {};
        
        // Agrupar por mês
        orders.forEach(order => {
            const date = new Date(order.createdAt);
            const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            
            if (!monthlySales[monthYear]) {
                monthlySales[monthYear] = 0;
            }
            monthlySales[monthYear] += order.totalAmount;
        });
        
        // Converter para o formato esperado pelo gráfico
        return Object.entries(monthlySales).map(([monthYear, total]) => {
            const [year, month] = monthYear.split('-');
            const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
            return {
                month: `${monthNames[parseInt(month) - 1]}/${year.slice(2)}`,
                total
            };
        }).sort((a, b) => {
            // Ordenar por data
            const [aMonth, aYear] = a.month.split('/');
            const [bMonth, bYear] = b.month.split('/');
            const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
            const aMonthIndex = monthNames.indexOf(aMonth);
            const bMonthIndex = monthNames.indexOf(bMonth);
            
            if (aYear !== bYear) return aYear - bYear;
            return aMonthIndex - bMonthIndex;
        });
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                
                // Buscar todos os dados em paralelo
                const [ordersRes, productsRes, usersRes] = await Promise.all([
                    apiClient.get('/orders/all'),
                    apiClient.get('/products'),
                    apiClient.get('/users')
                ]);

                const orders = ordersRes.data?.data || ordersRes.data || ordersRes;
                const products = productsRes.data?.data || productsRes.data || productsRes;
                const users = usersRes.data?.data || usersRes.data || usersRes;

                // Calcular métricas
                const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);
                const newCustomers = users.length;
                const activeProducts = products.length;

                // Obter pedidos recentes (últimos 3)
                const recentOrders = [...orders]
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .slice(0, 3);

                // Calcular dados de vendas mensais
                const salesData = calculateMonthlySales(orders);

                setDashboardData({
                    totalSales,
                    totalOrders: orders.length,
                    newCustomers,
                    activeProducts,
                    recentOrders,
                    salesData
                });
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                toast.error('Erro ao carregar dados do dashboard');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    // Configurações e dados para o gráfico de linha
    const salesChartOptions = {
        chart: {
            id: 'sales-line-chart',
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        xaxis: {
            categories: dashboardData.salesData.map(data => data.month),
            labels: {
                style: {
                    colors: '#6b7280',
                    fontSize: '12px',
                },
            },
            axisBorder: { show: false },
            axisTicks: { show: false },
        },
        yaxis: {
            labels: {
                style: {
                    colors: '#6b7280',
                    fontSize: '12px',
                },
                formatter: (value) => setCurrency(value),
            },
        },
        stroke: {
            curve: 'smooth',
            width: 3
        },
        grid: {
            borderColor: '#e5e7eb',
            strokeDashArray: 5,
        },
        colors: ['#10b981'],
        tooltip: {
            theme: 'light',
            y: {
                formatter: (value) => setCurrency(value)
            }
        }
    };

    const salesChartSeries = [{
        name: 'Vendas',
        data: dashboardData.salesData.map(data => data.total)
    }];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>
            
            {/* Cards de Estatísticas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard 
                    title="Vendas Totais" 
                    value={setCurrency(dashboardData.totalSales)} 
                    subtext="+15% este mês" 
                    icon={<DollarSign className="text-white"/>} 
                    color="bg-green-500"
                    loading={loading}
                />
                <StatCard 
                    title="Total de Pedidos" 
                    value={dashboardData.totalOrders} 
                    subtext="+5% hoje" 
                    icon={<ShoppingCart className="text-white"/>} 
                    color="bg-blue-500"
                    loading={loading}
                />
                <StatCard 
                    title="Novos Clientes" 
                    value={dashboardData.newCustomers} 
                    subtext="+8 esta semana" 
                    icon={<Users className="text-white"/>} 
                    color="bg-yellow-500"
                    loading={loading}
                />
            </div>

            {/* Layout Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <BentoBox className="lg:col-span-2">
                    <h2 className="font-bold text-xl text-gray-700 mb-4">Visão Geral de Vendas</h2>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
                        </div>
                    ) : (
                        <Chart 
                            options={salesChartOptions} 
                            series={salesChartSeries} 
                            type="line" 
                            height={350} 
                        />
                    )}
                </BentoBox>

                <BentoBox>
                    <h2 className="font-bold text-xl text-gray-700 mb-4">Pedidos Recentes</h2>
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="animate-pulse flex items-center justify-between">
                                    <div>
                                        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                                        <div className="h-3 bg-gray-100 rounded w-16"></div>
                                    </div>
                                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {dashboardData.recentOrders.map(order => (
                                <li key={order.id} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold">Pedido #{order.id}</p>
                                        <p className="text-sm text-gray-500">{order.customerName}</p>
                                    </div>
                                    <span className="font-bold text-green-600">
                                        {setCurrency(order.totalAmount)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </BentoBox>
            </div>
        </motion.div>
    );
};

export default Dashboard;