import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
// import useCartStore from '../../store/useCartStore'; // Assuming you have this for cart functionality

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // const addToCart = useCartStore(state => state.addToCart);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div className="text-red-500 flex items-center gap-2"><AlertCircle/> Erro: {error}</div>;
  if (!product) return <div>Produto não encontrado.</div>;
  
  const API_BASE_URL = 'http://localhost:3000';
  const imageUrl = product.imageUrl ? `${API_BASE_URL}${product.imageUrl}` : 'https://via.placeholder.com/600x400.png?text=Imagem+Indisponível';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Link to="/produtos" className="inline-flex items-center gap-2 text-green-600 hover:underline mb-6">
        <ArrowLeft size={18} />
        Voltar para produtos
      </Link>
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-lg shadow-md p-4"
        >
          <img src={imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-lg" />
        </motion.div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-lg text-gray-500 mt-2">{product.category}</p>
          <p className="text-3xl font-extrabold text-green-700 my-4">R$ {product.price.toFixed(2)}</p>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
          <button
            // onClick={() => addToCart(product)}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-all duration-300"
          >
            <ShoppingCart size={22} />
            Adicionar ao Carrinho
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;