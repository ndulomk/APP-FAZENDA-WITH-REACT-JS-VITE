import { useCallback, useEffect, useState } from 'react';
import { Filter } from 'lucide-react';
import { api } from '../../services/api';
import Products from '../components/Products';

const categories = [
  'Todos',
  'Vegetais',
  'Verduras',
  'Ovos',
  'Laticínios',
  'Padaria',
  'Outros',
];

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('Todos');

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.getProducts();
      setProducts(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts =
    filter === 'Todos'
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="container py-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Nossos Produtos</h1>
        <div className="flex items-center gap-2">
          <Filter className="text-gray-600" size={20} />
          <select
            onChange={(e) => setFilter(e.target.value)}
            value={filter}
            className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
      {loading ? (
        <p className="text-center text-gray-500">Carregando...</p>
      ) : (
        <Products filteredProducts={filteredProducts} />
      )}
    </div>
  );
};

export default ProductPage;