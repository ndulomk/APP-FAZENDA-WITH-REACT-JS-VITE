import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../../services/api';
import { toast } from 'sonner';

const AdminCustomers = () => {
    const [customers, setCustomers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        totalPages: 1,
        totalItems: 0
    });
    const [loading, setLoading] = useState(false);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const response = await api.getUsers(pagination.page, pagination.limit, searchTerm);
            
            setCustomers(response.data || []);
            setPagination(prev => ({
                ...prev,
                totalPages: response.pagination?.totalPages || 1,
                totalItems: response.total || 0
            }));
        } catch (error) {
            toast.error('Erro ao carregar clientes');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, [pagination.page, pagination.limit, searchTerm]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page on new search
    };

    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > pagination.totalPages) return;
        setPagination(prev => ({ ...prev, page: newPage }));
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'AOA'
        }).format(value || 0);
    };

    const renderPagination = () => {
        const { page, totalPages } = pagination;
        const pages = [];

        // Always show first page
        pages.push(1);
        
        // Show pages around current page
        const startPage = Math.max(2, page - 2);
        const endPage = Math.min(totalPages - 1, page + 2);
        
        if (startPage > 2) pages.push('...');
        
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        
        if (endPage < totalPages - 1) pages.push('...');
        
        // Always show last page if there's more than one page
        if (totalPages > 1) pages.push(totalPages);

        return (
            <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">
                    Mostrando {((pagination.page - 1) * pagination.limit) + 1}-
                    {Math.min(pagination.page * pagination.limit, pagination.totalItems)} de {pagination.totalItems} clientes
                </div>
                
                <div className="flex items-center space-x-1">
                    <button
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={pagination.page === 1 || loading}
                        className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    {pages.map((pageNumber, index) => (
                        pageNumber === '...' ? (
                            <span key={`ellipsis-${index}`} className="px-3 py-1">...</span>
                        ) : (
                            <button
                                key={pageNumber}
                                onClick={() => handlePageChange(pageNumber)}
                                disabled={loading}
                                className={`w-10 h-10 rounded-md flex items-center justify-center ${
                                    pagination.page === pageNumber 
                                        ? 'bg-green-600 text-white' 
                                        : 'hover:bg-gray-100'
                                }`}
                            >
                                {pageNumber}
                            </button>
                        )
                    ))}

                    <button
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={pagination.page === pagination.totalPages || loading}
                        className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        );
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="container mx-auto px-4 sm:px-6 lg:px-8 py-8"
        >
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Gerenciar Clientes</h1>
            
            <div className="mb-6 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Buscar por nome ou email..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
                </div>
            ) : (
                <>
                    <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
                        <table className="w-full min-w-max">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4 text-left font-semibold text-gray-700">Nome</th>
                                    <th className="p-4 text-left font-semibold text-gray-700">Email</th>
                                    <th className="p-4 text-left font-semibold text-gray-700">Cliente Desde</th>
                                    <th className="p-4 text-left font-semibold text-gray-700">Total Gasto</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {customers.length > 0 ? (
                                    customers.map(customer => (
                                        <tr key={customer.id} className="hover:bg-gray-50">
                                            <td className="p-4">{customer.name}</td>
                                            <td className="p-4">{customer.email}</td>
                                            <td className="p-4">{formatDate(customer.createdAt)}</td>
                                            <td className="p-4 font-medium">{formatCurrency(customer.totalSpent)}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="p-4 text-center text-gray-500">
                                            Nenhum cliente encontrado
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {pagination.totalPages > 1 && renderPagination()}
                </>
            )}
        </motion.div>
    );
};

export default AdminCustomers;