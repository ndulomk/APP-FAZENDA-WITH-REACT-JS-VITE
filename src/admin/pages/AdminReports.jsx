import React from 'react';
import { motion } from 'framer-motion';
import Chart from 'react-apexcharts';

const AdminReports = () => {
    // Exemplo de dados para gráfico de pizza (Vendas por Categoria)
    const categoryChartOptions = {
        chart: {
            type: 'donut',
        },
        labels: ['Vegetais', 'Laticínios', 'Ovos', 'Verduras', 'Outros'],
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#84cc16', '#6366f1'],
        legend: { position: 'bottom' },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: '100%'
                },
                legend: {
                    position: 'bottom'
                }
            }
        }]
    };
    const categoryChartSeries = [44, 55, 13, 43, 22];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Relatórios</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Vendas por Categoria</h2>
                    <Chart options={categoryChartOptions} series={categoryChartSeries} type="donut" width="100%" />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Relatório de Estoque</h2>
                     {/* Aqui poderia ter outro gráfico ou uma lista */}
                    <p>Relatório detalhado de estoque em breve...</p>
                </div>
            </div>
        </motion.div>
    );
};

export default AdminReports;
