import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | Dojahan';
  }, []);

  const sections = [
    {
      title: 'Information We Collect',
      text: 'We collect your name, phone number, email address, and delivery address when you place an order. This information is necessary to process and deliver your purchase.',
    },
    {
      title: 'How We Use Your Information',
      text: 'Your information is used solely for order processing, delivery coordination, and customer support. We may use your WhatsApp contact to provide order updates and shipping notifications.',
    },
    {
      title: 'Data Protection',
      text: 'We do not sell, trade, or share your personal information with third parties for marketing purposes. Your data is stored securely and accessed only by authorized personnel.',
    },
    {
      title: 'Secure Checkout',
      text: 'We offer a secure checkout experience. As we use Cash on Delivery and WhatsApp-based order confirmation, no payment card information is stored on our servers.',
    },
    {
      title: 'WhatsApp Communication',
      text: 'By placing an order, you consent to receiving order updates and delivery information via WhatsApp. You may request to opt out of non-essential communications at any time.',
    },
    {
      title: 'Cookies & Tracking',
      text: 'We use minimal cookies to enhance your browsing experience. No third-party tracking cookies are used for advertising purposes.',
    },
  ];

  return (
    <div className="bg-white text-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">
          <h1 className="text-2xl md:text-4xl font-heading font-semibold text-black mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>

          <div className="space-y-8">
            {sections.map((item, index) => (
              <div key={index}>
                <h2 className="text-base md:text-lg font-semibold text-black mb-2">
                  {item.title}
                </h2>
                <p className="text-sm md:text-base text-gray-600 leading-7">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              If you have any questions about our privacy practices, please{' '}
              <Link to="/contact" className="text-black font-medium underline hover:no-underline">
                contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

