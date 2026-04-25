import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import { formatPrice } from '../utils/formatPrice';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.id);

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
    if (!liked) {
      toast.success('Added to Wishlist');
    } else {
      toast('Removed from Wishlist', { icon: '💔' });
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: null,
      image: product.images?.[0] || product.image,
    });
    toast.success('Added to Cart');
  };

  return (
    <article
      onClick={() => navigate(`/product/${product.id}`)}
      className="group cursor-pointer overflow-hidden rounded-2xl md:rounded-[28px] border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative overflow-hidden bg-gray-100">
        <img src={product.images?.[0] || product.image} alt={product.name} className="h-44 md:h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 md:top-4 md:right-4 rounded-full border border-white/80 bg-white/70 backdrop-blur p-2 shadow-sm transition hover:bg-white z-10"
          aria-label="Toggle Wishlist"
        >
          <svg
            className={`w-4 h-4 md:w-5 md:h-5 transition ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div className="space-y-2 md:space-y-4 p-3 md:p-6">
        <div className="min-h-[3rem] md:min-h-0">
          <h3 className="text-xs md:text-lg font-heading font-semibold text-black line-clamp-1">{product.title}</h3>
          <p className="text-[10px] md:text-sm text-gray-500 line-clamp-1">{product.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[10px] md:text-xs font-medium text-gray-500 uppercase">{product.category}</span>
            {product.rating && <span className="text-[10px] md:text-xs text-yellow-500">★ {product.rating}</span>}
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <span className="text-sm md:text-lg font-semibold text-black">{formatPrice(product.price)}</span>
          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto rounded-full border border-black px-3 py-1.5 md:px-5 md:py-2 text-[10px] md:text-sm font-medium text-black transition hover:bg-black hover:text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
