import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';
import { useCart } from '../components/CartContext';
import { formatPrice } from '../utils/formatPrice';

const Checkout = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Checkout | Dojahan';
  }, []);
  const shipping = cartItems.length > 0 ? 149.9 : 0;
  const totalAmount = subtotal + shipping;

  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    billingAddress: '',
    billingCity: '',
    notes: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // 1. Prepare Product List String
    const productList = cartItems.map((item, index) => (
      `${index + 1}. ${item.name}\nSize: ${item.selectedSize || '-'} | Color: ${item.selectedColor || '-'} | Qty: ${item.quantity} | Price: ${formatPrice(item.price)}`
    )).join('\n');

    // 2. Prepare Date
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    const billingInfo = sameAsShipping ? 'Same as Shipping' : `${formData.billingAddress}, ${formData.billingCity}`;

    // 3. Create Message Format
    const message = `*Dojahan New Order*

*Customer Details:*
Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}
Address: ${formData.address}
City: ${formData.city}
*Billing Address:* ${billingInfo}
${formData.notes ? `Notes: ${formData.notes}` : ''}

*Products:*
${productList}

*Total Amount:* ${formatPrice(totalAmount)}
*Payment Method:* Cash on Delivery
*Order Date:* ${today}`;

    // 4. Encode and Open WhatsApp
    const whatsappUrl = `https://wa.me/923339968278?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");

    // 5. Clear Cart and Redirect
    clearCart();
    navigate('/success');
  };

  return (
    <div className="bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <BackButton title="Checkout" />
            <p className="mt-3 text-sm uppercase tracking-[0.4em] text-gray-500">Secure Order</p>
          </div>
          <p className="text-sm text-gray-600">Secure checkout with a refined experience.</p>
        </div>

        <div className="mt-10 grid gap-10 xl:grid-cols-[1.5fr_0.9fr]">
          <form onSubmit={handleSubmit} className="space-y-8 rounded-[32px] border border-gray-200 bg-gray-50 p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-heading font-semibold text-black">Shipping Details</h2>
                <p className="mt-2 text-sm text-gray-600">Enter your delivery address.</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm text-slate-700">
                  Full Name
                  <input
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </label>
                <label className="block text-sm text-slate-700">
                  Phone Number
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0300 1234567"
                    className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </label>
                <label className="block text-sm text-slate-700 sm:col-span-2">
                  Email
                  <input
                    required
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </label>
                <label className="block text-sm text-slate-700 sm:col-span-2">
                  Address
                  <input
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street address, Apartment, Suite"
                    className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </label>
                <label className="block text-sm text-slate-700 sm:col-span-2">
                  City
                  <input
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Karachi, Lahore, Islamabad"
                    className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </label>

                <div className="sm:col-span-2 flex items-center gap-3 py-2">
                  <input
                    id="sameAsShipping"
                    type="checkbox"
                    checked={sameAsShipping}
                    onChange={(e) => setSameAsShipping(e.target.checked)}
                    className="h-5 w-5 rounded border-gray-300 accent-black focus:ring-black"
                  />
                  <label htmlFor="sameAsShipping" className="text-sm font-medium text-slate-700 cursor-pointer">
                    Billing address same as shipping
                  </label>
                </div>

                {!sameAsShipping && (
                  <div className="sm:col-span-2 grid gap-6 sm:grid-cols-2 pt-4 border-t border-gray-200 animate-in fade-in slide-in-from-top-1 duration-300">
                    <label className="block text-sm text-slate-700">
                      Billing Address
                      <input
                        required={!sameAsShipping}
                        name="billingAddress"
                        value={formData.billingAddress}
                        onChange={handleChange}
                        className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                      />
                    </label>
                    <label className="block text-sm text-slate-700">
                      Billing City
                      <input
                        required={!sameAsShipping}
                        name="billingCity"
                        value={formData.billingCity}
                        onChange={handleChange}
                        className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                      />
                    </label>
                  </div>
                )}

                <label className="block text-sm text-slate-700 sm:col-span-2">
                  Order Notes (Optional)
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Any specific delivery instructions..."
                    className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button type="submit" className="w-full rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-900 flex items-center justify-center gap-2">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-2.531c1.566.93 3.19 1.419 4.85 1.419 5.4 0 9.789-4.392 9.792-9.792.001-2.614-1.02-5.071-2.875-6.928s-4.314-2.875-6.928-2.875c-5.4 0-9.792 4.39-9.794 9.793-.001 1.724.498 3.413 1.445 4.888l-.948 3.461 3.56-.934zM16.573 14.993c-.27-.135-1.597-.788-1.845-.878-.248-.09-.429-.135-.61.135-.181.271-.7 1.096-.856 1.277-.156.181-.312.203-.582.068-.27-.135-1.141-.421-2.174-1.341-.803-.715-1.346-1.598-1.503-1.869-.157-.27-.017-.417.118-.552.122-.121.27-.316.406-.474.135-.158.181-.271.27-.451.09-.18.045-.339-.023-.474-.068-.135-.61-1.469-.834-2.011-.218-.526-.459-.443-.61-.45l-.52-.008c-.18 0-.474.068-.721.339-.247.271-.947.925-.947 2.256s.969 2.618 1.104 2.8c.135.18 1.907 2.911 4.619 4.082.645.278 1.148.445 1.542.571.648.206 1.238.177 1.703.108.519-.077 1.597-.653 1.822-1.282.225-.629.225-1.171.157-1.282-.067-.111-.247-.156-.518-.291z" />
                </svg>
                Place Order on WhatsApp
              </button>
              <button type="button" onClick={() => navigate('/shop')} className="w-full rounded-full border border-gray-300 bg-white px-6 py-4 text-sm font-semibold text-black transition hover:bg-gray-50">
                Continue Shopping
              </button>
            </div>
          </form>

          <aside className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-heading font-semibold text-black">Order Summary</h2>
            <div className="mt-6 space-y-4">
              {cartItems.map((item) => (
                <div key={item.cartId || item.id} className="border-b border-gray-100 pb-3 mb-3 text-sm">
                  <p className="font-semibold text-black">{item.name}</p>
                  <p className="text-gray-500">Size: {item.selectedSize || 'Default'}</p>
                  <p className="text-gray-500">Color: {item.selectedColor || 'Default'}</p>
                  <p className="text-gray-500">Qty: {item.quantity}</p>
                  <p className="font-medium text-black">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
              <div className="flex justify-between text-sm text-gray-600 pt-2">
                <span>Shipping</span>
                <span>{formatPrice(shipping)}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-6 text-lg font-semibold text-black">
              <span>Total</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
            <p className="mt-6 text-sm leading-7 text-gray-600">
              Your order will be finalized via WhatsApp. We accept Cash on Delivery.
            </p>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;