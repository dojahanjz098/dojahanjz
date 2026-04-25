import { Link } from 'react-router-dom';
import { useWishlist } from '../components/WishlistContext';
import { useCart } from '../components/CartContext';
import BackButton from '../components/BackButton';
import Footer from '../components/Footer';
import { formatPrice } from '../utils/formatPrice';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: null,
      selectedColor: null,
      image: product.images?.[0] || product.image,
    });
    toast.success('Added to Cart');
  };

  return (
    <div className="bg-white text-slate-900 pt-4 md:pt-8">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <BackButton title="Wishlist" />
            <p className="mt-2 text-xs md:text-sm text-gray-600">Your saved favorites.</p>
          </div>
          <p className="text-xs text-gray-500">{wishlistItems.length} items</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-gray-100 bg-gray-50 p-8 md:p-16 text-center">
            <svg className="mx-auto mb-4 h-12 w-12 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <p className="text-lg md:text-xl font-semibold text-black">Your wishlist is empty</p>
            <p className="mt-2 text-xs md:text-sm text-gray-600">Save your favorite pieces and find them here anytime.</p>
            <Link
              to="/shop"
              className="mt-8 inline-flex rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="mt-8 md:mt-10 grid gap-4 md:gap-8 grid-cols-2 md:grid-cols-2 xl:grid-cols-3">
            {wishlistItems.map((product) => (
              <div key={product.id} className="group overflow-hidden rounded-2xl md:rounded-[28px] border border-gray-100 bg-white shadow-sm">
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative overflow-hidden bg-gray-100">
                    <img
                      src={product.images?.[0] || product.image}
                      alt={product.name}
                      className="h-44 md:h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="space-y-2 md:space-y-4 p-3 md:p-6">
                  <h3 className="text-xs md:text-lg font-heading font-semibold text-black line-clamp-1">{product.name}</h3>
                  <p className="mt-2 text-sm md:text-lg font-semibold text-black">{formatPrice(product.price)}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 rounded-full border border-black px-3 py-2 text-[10px] md:text-sm font-medium text-black transition hover:bg-black hover:text-white"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        removeFromWishlist(product.id);
                        toast('Removed from Wishlist', { icon: '💔' });
                      }}
                      className="rounded-full border border-red-200 bg-red-50 px-3 py-2 text-red-600 transition hover:bg-red-100"
                      aria-label="Remove"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Wishlist;

