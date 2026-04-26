import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ProductCard from '../components/ProductCard';
import { getProductById, getRelatedProducts } from '../data/products';
import BackButton from '../components/BackButton';
import { useCart } from '../components/CartContext';
import { useWishlist } from '../components/WishlistContext';
import { formatPrice } from '../utils/formatPrice';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);
  const relatedProducts = getRelatedProducts(id);

  useEffect(() => {
    document.title = product ? `${product.name} | Dojahan` : 'Product Details | Dojahan';
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [id, product]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [validationError, setValidationError] = useState('');
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = product ? isInWishlist(product.id) : false;

  const handleAddToCart = () => {
    setValidationError('');
    if (product.sizes?.length > 0 && !selectedSize) {
      setValidationError('Please select a size.');
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[selectedImage] || product.image,
      quantity: quantity,
      selectedSize: selectedSize,
    });
    toast.success('Added to Cart');
  };

  const handleBuyNow = () => {
    setValidationError('');
    if (product.sizes?.length > 0 && !selectedSize) {
      setValidationError('Please select a size.');
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[selectedImage] || product.image,
      quantity: quantity,
      selectedSize: selectedSize,
    });
    toast.success('Added to Cart');
    navigate('/checkout');
  };

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-heading font-semibold text-black">Product Not Found</h1>
          <p className="mb-6 text-gray-600">Sorry, this product doesn't exist.</p>
          <button
            onClick={() => navigate('/shop')}
            className="rounded-full bg-black px-8 py-3 text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-16 pb-24 md:pb-8 md:pt-24 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <BackButton title="Product Details" />

        {/* Breadcrumb */}
        <nav className="mb-6 md:mb-8 flex items-center space-x-2 text-[10px] md:text-sm">
          <button onClick={() => navigate('/')} className="text-gray-600 hover:text-black transition">
            Home
          </button>
          <span className="text-gray-400">/</span>
          <button onClick={() => navigate('/shop')} className="text-gray-600 hover:text-black transition">
            Shop
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-black font-medium">{product.name}</span>
        </nav>

        {/* Product Section */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-2 mb-8 md:mb-12">
          {/* Image Section */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl md:rounded-[32px] bg-gray-100 h-[380px] md:h-[600px] flex items-center justify-center group">
              <img
                src={product.images?.[selectedImage] || product.images?.[0] || product.image}
                alt={product.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
              {/* Wishlist Button */}
              <button
                onClick={() => {
                  toggleWishlist(product);
                  if (!liked) {
                    toast.success('Added to Wishlist');
                  } else {
                    toast('Removed from Wishlist', { icon: '💔' });
                  }
                }}
                className="absolute top-4 right-4 rounded-full border border-white bg-white/80 backdrop-blur p-2.5 shadow-lg transition hover:bg-white z-10"
              >
                <svg
                  className={`w-5 h-5 transition ${liked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                  viewBox="0 0 24 24"
                  fill={liked ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === idx ? 'border-black' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div className="flex flex-col space-y-6">
            {/* Title & Rating */}
            <div className="space-y-1">
              <h1 className="text-2xl md:text-4xl font-heading font-semibold text-black">{product.title}</h1>
              <p className="text-sm md:text-base text-gray-600 font-medium">{product.name}</p>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-400">{product.category}</p>

              {/* Rating */}
              <div className="mt-3 md:mt-4 flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-medium text-black">{product.rating}</span>
                <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="flex items-baseline gap-3 border-y border-gray-100 py-4 md:py-6">
              <p className="text-2xl md:text-3xl font-bold text-black">{formatPrice(product.price)}</p>
              {product.oldPrice && (
                <p className="text-lg text-gray-400 line-through font-normal">{formatPrice(product.oldPrice)}</p>
              )}
            </div>

            {/* Size Selector */}
            <div>
              <label className="block text-sm font-medium text-black mb-3">Size</label>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 rounded-lg border-2 font-medium transition ${
                      selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 text-black hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between md:justify-start md:space-x-4">
              <label className="text-sm font-medium text-black">Quantity</label>
              <div className="flex items-center border border-gray-200 rounded-lg w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-black hover:bg-gray-100 transition"
                >
                  −
                </button>
                <span className="px-6 py-2 font-medium text-black">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-black hover:bg-gray-100 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              <button 
                onClick={handleAddToCart}
                className="w-full h-12 rounded-xl border border-black bg-white font-medium text-black transition hover:bg-black hover:text-white"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="w-full h-12 rounded-xl bg-black text-white font-medium transition hover:opacity-90"
              >
                Buy Now
              </button>
            </div>
            {validationError && (
              <p className="text-sm text-red-600 font-medium">{validationError}</p>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-8 md:mb-12">
          <div className="border-b border-gray-100 flex space-x-6 md:space-x-8 mb-6 md:mb-8 overflow-x-auto scrollbar-hide">
            {['details', 'support', 'ratings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-xs md:text-sm font-medium transition capitalize whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-b-2 border-black text-black'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                {tab === 'ratings' ? 'Customer Ratings' : tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-3xl">
            {activeTab === 'details' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-2">Product Description</h3>
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-2">Product Details</h3>
                  <ul className="space-y-2 list-disc list-inside text-gray-600 leading-relaxed">
                    {product.details?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Specifications</h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start space-x-3">
                      <span className="text-gray-400 mt-1">✓</span>
                      <span className="text-gray-600">Premium quality materials</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-gray-400 mt-1">✓</span>
                      <span className="text-gray-600">Hand-finished stitching</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-gray-400 mt-1">✓</span>
                      <span className="text-gray-600">Eco-friendly packaging</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-gray-400 mt-1">✓</span>
                      <span className="text-gray-600">Free returns within 30 days</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'support' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Customer Support</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a 
                      href="https://wa.me/923339968278" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-black transition group"
                    >
                      <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-green-500 transition-colors">
                        <svg className="w-5 h-5 text-green-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">WhatsApp</p>
                        <p className="text-sm font-semibold text-black">0333 9968278</p>
                      </div>
                    </a>
                    <a 
                      href="mailto:dojahanjz@gmail.com" 
                      className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-black transition group"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                        <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm font-semibold text-black">dojahanjz@gmail.com</p>
                      </div>
                    </a>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Connect With Us</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl border border-gray-100 text-center">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.tiktok.com/@dojahan.official_?_r=1&_t=ZS-95lexuDJtXs" 
                        alt="TikTok QR" 
                        className="mx-auto mb-3 w-32 h-32" 
                      />
                      <p className="text-xs font-semibold text-black">Scan for TikTok</p>
                    </div>
                    <div className="p-4 rounded-2xl border border-gray-100 text-center">
                      <img 
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.instagram.com/dojahan.official/" 
                        alt="Instagram QR" 
                        className="mx-auto mb-3 w-32 h-32" 
                      />
                      <p className="text-xs font-semibold text-black">Scan for Instagram</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-black mb-2">Shipping Information</h3>
                  <p className="text-gray-600">Free shipping on orders over Rs 10,000. Standard delivery takes 5-7 business days.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-black mb-2">Return Policy</h3>
                  <p className="text-gray-600">We offer hassle-free returns within 30 days of purchase. Items must be in original condition with tags attached.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-black mb-2">Care Instructions</h3>
                  <p className="text-gray-600">Refer to the care label on the product for specific washing and maintenance instructions to ensure longevity.</p>
                </div>
              </div>
            )}

            {activeTab === 'ratings' && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div>
                    <div className="text-3xl md:text-4xl font-semibold text-black">{product.rating}</div>
                    <div className="flex mt-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600">Based on {product.reviews} reviews</p>
                </div>
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center space-x-3">
                      <span className="text-sm text-gray-600 w-8">{stars}★</span>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-400"
                          style={{ width: `${(stars / 5) * 80}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-gray-100 pt-8 md:pt-12">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold text-black mb-6 md:mb-8">You Might Also Like</h2>
            <div className="grid gap-4 md:gap-6 grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Mobile Add to Cart Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white/90 p-4 pb-7 backdrop-blur-lg md:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col max-w-[50%]">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-black">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-xs text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
              )}
            </div>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium truncate">{product.title}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex-1 rounded-full bg-black py-4 text-sm font-semibold text-white shadow-xl active:scale-[0.98] transition-all"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;