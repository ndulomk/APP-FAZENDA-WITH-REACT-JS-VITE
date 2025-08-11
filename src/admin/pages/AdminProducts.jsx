// client/src/components/AdminProducts.js
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Edit, Trash2, Search, AlertCircle } from 'lucide-react';
import { api } from '../../services/api'; 
import ProductModal from '../../client/components/ProductModal';
import DeleteConfirmationModal from '../../client/components/DeleteConfirmationModal';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.getProducts();
      setProducts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleOpenAddModal = () => {
    setSelectedProduct(null);
    setProductModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setSelectedProduct(product);
    setProductModalOpen(true);
  };

  const handleOpenDeleteModal = (product) => {
    setSelectedProduct(product);
    setDeleteModalOpen(true);
  };

  const handleCloseModals = () => {
    setProductModalOpen(false);
    setDeleteModalOpen(false);
    setSelectedProduct(null);
  };

  const handleSaveProduct = async (formData, productId) => {
    try {
      if (productId) {
        await api.updateProduct(productId, formData);
        console.log(api)
      } else {
        const res = await api.createProduct(formData);
        console.log(res)
      }
      fetchProducts(); // Refresh list
      handleCloseModals();
    } catch (err) {
      alert(`Erro ao salvar produto: ${err.message}`);
    }
  };

  const handleDeleteProduct = async () => {
    if (!selectedProduct) return;
    try {
      await api.deleteProduct(selectedProduct.id);
      fetchProducts(); // Refresh list
      handleCloseModals();
    } catch (err) {
      alert(`Erro ao deletar produto: ${err.message}`);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const API_BASE_URL = 'http://localhost:3000';

  return (
    <>
      <ProductModal
        isOpen={isProductModalOpen}
        onClose={handleCloseModals}
        onSave={handleSaveProduct}
        product={selectedProduct}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseModals}
        onConfirm={handleDeleteProduct}
        productName={selectedProduct?.name}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Gerenciar Produtos</h1>
          <motion.button onClick={handleOpenAddModal} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2">
            <PlusCircle size={20} />
            Adicionar Produto
          </motion.button>
        </div>

        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {loading && <p>Carregando produtos...</p>}
        {error && <p className="text-red-500 flex items-center gap-2"><AlertCircle/> {error}</p>}

        {!loading && !error && (
          <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold">Imagem</th>
                  <th className="p-4 font-semibold">Nome</th>
                  <th className="p-4 font-semibold">Categoria</th>
                  <th className="p-4 font-semibold">Preço</th>
                  <th className="p-4 font-semibold">Estoque</th>
                  <th className="p-4 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">
                      <img
                        src={product.imageUrl ? `${API_BASE_URL}${product.imageUrl}` : 'https://via.placeholder.com/80'}
                        alt={product.name}
                        className="h-12 w-12 object-cover rounded-md"
                      />
                    </td>
                    <td className="p-4 font-medium text-gray-800">{product.name}</td>
                    <td className="p-4 text-gray-600">{product.category}</td>
                    <td className="p-4 text-gray-600">AOA {product.price.toFixed(2)}</td>
                    <td className="p-4 text-gray-600">{product.stock}</td>
                    <td className="p-4 flex gap-3">
                      <button onClick={() => handleOpenEditModal(product)} className="text-blue-600 hover:text-blue-800"><Edit size={20} /></button>
                      <button onClick={() => handleOpenDeleteModal(product)} className="text-red-600 hover:text-red-800"><Trash2 size={20} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default AdminProducts;