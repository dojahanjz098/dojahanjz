import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const Terms = () => {
  useEffect(() => {
    document.title = 'Terms | Dojahan';
  }, []);

  const terms = [
    {
      title: 'Pricing',
      text: 'All prices are listed in Pakistani Rupees (Rs). Prices may change without prior notice due to market conditions, currency fluctuations, or supplier costs. The price at the time of order confirmation is final.',
    },
    {
      title: 'Product Representation',
      text: 'We make every effort to display product colors accurately. However, colors may slightly vary due to screen settings, lighting conditions, and photography. Minor variations in shade or texture do not qualify for returns.',
    },
    {
      title: 'Order Confirmation',
      text: 'All orders are confirmed via WhatsApp. Once you submit an order, our team will contact you on the provided WhatsApp number to confirm availability, delivery timeline, and total amount before processing.',
    },
    {
      title: 'Delivery Timeline',
      text: 'Delivery timelines may vary depending on your city and location. Estimated delivery times are provided at checkout but are not guaranteed. Delays due to weather, logistics, or public holidays may occur.',
    },
    {
      title: 'Order Cancellation',
      text: 'We reserve the right to cancel orders suspected of misuse, fraud, or bulk purchasing for resale. Orders may also be cancelled if the item becomes unavailable after order placement.',
    },
    {
      title: 'Acceptance of Terms',
      text: 'By placing an order on Dojahan, you agree to these Terms & Conditions. We reserve the right to update these terms at any time without prior notice.',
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
            Terms & Conditions
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>

          <div className="space-y-8">
            {terms.map((item, index) => (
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
              For questions about our terms, please{' '}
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

export default Terms;

