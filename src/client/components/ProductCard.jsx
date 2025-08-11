import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import useCurrency from '../../utils/useCurrency';
import useCartStore from '../../store/useCartStore'; // Import the actual store
import { toast } from 'sonner';

const ProductCard = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { setCurrency } = useCurrency();
  const { addToCart, isLoading } = useCartStore(); // Get addToCart from store
  
  const API_BASE_URL = 'http://localhost:3000';
  const imageUrl = product?.imageUrl
    ? `${API_BASE_URL}${product.imageUrl}`
    : 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop';

  const handleProductClick = () => {
    console.log('Navigate to product:', product?.id);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      await addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        category: product.category
      }, 1); // Default quantity to 1
      toast.success(`${product.name} adicionado ao carrinho!`);
    } catch (error) {
      toast.error(error.message || 'Falha ao adicionar ao carrinho');
    }
  };

  return (
    <motion.div
      className="relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
      whileHover={{ y: -5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Wishlist Button */}
      <button 
        onClick={() => setIsLiked(!isLiked)}
        className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm"
        aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
        disabled={isLoading}
      >
        <Heart 
          size={20} 
          className={isLiked ? "fill-red-500 text-red-500" : "text-gray-400"} 
        />
      </button>

      {/* Image Container */}
      <div 
        className="relative aspect-square overflow-hidden cursor-pointer group"
        onClick={handleProductClick}
      >
        <motion.img
          src={imageUrl}
          alt={product?.name || 'Product'}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          initial={{ opacity: 1 }}
          whileHover={{ opacity: 0.95 }}
        />
        
        {/* Quick View Overlay */}
        {isHovered && (
          <motion.div 
            className="absolute inset-0 bg-black/10 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.span 
              className="text-white font-medium text-sm bg-black/70 px-3 py-1 rounded-full"
              initial={{ y: 10 }}
              animate={{ y: 0 }}
            >
              Ver detalhes
            </motion.span>
          </motion.div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
              {product?.category || 'Categoria'}
            </span>
            <h3 
              className="text-lg font-semibold text-gray-900 mt-1 line-clamp-2 hover:text-emerald-600 transition-colors cursor-pointer"
              onClick={handleProductClick}
            >
              {product?.name || 'Nome do Produto'}
            </h3>
          </div>
          
          {/* Rating */}
          <div className="flex items-center bg-emerald-50 px-2 py-1 rounded-full">
            <Star size={14} className="fill-emerald-500 text-emerald-500" />
            <span className="text-xs font-medium text-emerald-700 ml-1">4.8</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            {product?.originalPrice && (
              <p className="text-sm text-gray-500 line-through">
                {setCurrency(product.originalPrice)}
              </p>
            )}
            <p className="text-xl font-bold text-emerald-600">
              {setCurrency(product?.price || 29.99)}
            </p>
          </div>
          
          <motion.button
            onClick={handleAddToCart}
            className="p-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors disabled:opacity-50"
            whileTap={{ scale: 0.9 }}
            aria-label="Add to cart"
            disabled={isLoading}
          >
            <ShoppingCart size={18} />
          </motion.button>
        </div>
      </div>

      {/* Floating Add to Cart Button - Mobile */}
      <motion.button
        onClick={handleAddToCart}
        className="md:hidden absolute bottom-4 right-4 p-3 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 disabled:opacity-50"
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          y: isHovered ? 0 : 10 
        }}
        transition={{ type: 'spring', stiffness: 300 }}
        aria-label="Add to cart"
        disabled={isLoading}
      >
        <ShoppingCart size={18} />
      </motion.button>
    </motion.div>
  );
};

export default ProductCard;