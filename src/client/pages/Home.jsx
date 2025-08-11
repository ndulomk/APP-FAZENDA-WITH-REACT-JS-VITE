import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import Products from '../components/Products';
import HeroSection from '../components/HeroSection';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.getProducts();
      setProducts(response.data.slice(0, 8)); 
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="container mx-auto"
    >
       <HeroSection/>
 

      <section className="py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-8">
          Produtos em Destaque
        </h2>
        {loading ? (
          <p className="text-center text-gray-500">Carregando...</p>
        ) : (
          <Products filteredProducts={products} />
        )}
      </section>
    </motion.div>
  );
};

export default Home;