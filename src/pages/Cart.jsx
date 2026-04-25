import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import { useCart } from '../components/CartContext';
import { formatPrice } from '../utils/formatPrice';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart();

  useEffect(() => {
    document.title = 'Cart | Dojahan';
  }, []);

  const shipping = cartItems.length > 0 ? 500 : 0;
  const total = subtotal + shipping;

  const handleRemove = (cartId) => {
    removeFromCart(cartId);
    toast('Item removed from cart', { icon: '🗑️' });
  };

  return (
    <div className="bg-white text-slate-900 pt-4">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <BackButton title="Your Cart" />
            <p className="mt-2 text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Shopping Cart</p>
          </div>
          <p className="text-xs md:text-sm text-gray-600">{cartItems.length} items selected</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-gray-100 bg-gray-50 p-8 md:p-12 text-center">
            <p className="text-lg md:text-xl font-semibold text-black">Your cart is empty.</p>
            <p className="mt-2 text-xs md:text-sm text-gray-600">Browse our collection and add the pieces you love.</p>
            <Link to="/shop" className="mt-8 inline-flex rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-900">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 md:mt-10 grid gap-8 md:gap-10 xl:grid-cols-[1.5fr_0.8fr]">
            <div className="space-y-4 md:space-y-6">
              {cartItems.map((item) => (
                <div key={item.cartId} className="rounded-2xl md:rounded-[32px] border border-gray-100 bg-white p-4 md:p-6 shadow-sm">
                  <div className="flex flex-row gap-4 md:gap-6 items-center">
                    <img src={item.image} alt={item.name} className="h-20 w-20 md:h-36 md:w-36 rounded-xl md:rounded-[28px] object-cover" />
                    <div className="flex-1">
                      <h2 className="text-sm md:text-xl font-semibold text-black line-clamp-1">{item.name}</h2>
                      <div className="mt-1 text-[10px] md:text-sm text-gray-600 space-x-2">
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                        {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                      </div>
                      <p className="mt-2 text-sm md:text-lg font-semibold text-black">{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 md:gap-4">
                      <div className="flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-2 py-1 md:px-3 md:py-2">
                        <button type="button" onClick={() => updateQuantity(item.cartId, -1)} className="px-1 text-base font-semibold text-black">−</button>
                        <span className="min-w-[20px] text-center text-xs font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.cartId, 1)} className="px-1 text-base font-semibold text-black">+</button>
                      </div>
                      <button type="button" onClick={() => handleRemove(item.cartId)} className="text-[10px] md:text-sm font-medium text-red-600 transition hover:text-red-800">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-2xl md:rounded-[32px] border border-gray-100 bg-gray-50 p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-heading font-semibold text-black">Order Summary</h2>
              <div className="mt-4 md:mt-6 space-y-3 md:space-y-4 text-xs md:text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{formatPrice(shipping)}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-6 flex items-center justify-between border-t border-gray-200 pt-4 md:pt-6 text-base md:text-lg font-semibold text-black">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link to="/checkout" className="mt-8 block rounded-full bg-black px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-gray-900">
                Checkout Now
              </Link>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Cart;