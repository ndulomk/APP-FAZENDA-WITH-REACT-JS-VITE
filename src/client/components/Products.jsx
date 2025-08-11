import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

export default function Products({filteredProducts}){
  return (
    <div>
      <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
          {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
          ))}
      </motion.div>
    </div>
  )
}