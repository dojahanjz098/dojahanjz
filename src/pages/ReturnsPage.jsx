import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const ReturnPolicy = () => {
  useEffect(() => {
    document.title = 'Return Policy | Dojahan';
  }, []);

  const policies = [
    {
      title: 'Exchange Window',
      text: 'Exchange is available within 7 days of receiving your order. Please initiate your exchange request within this timeframe.',
    },
    {
      title: 'Product Condition',
      text: 'The product must be unused, unwashed, and in its original condition with all tags attached. Items showing signs of wear will not be accepted.',
    },
    {
      title: 'Original Packaging',
      text: 'All returns must include the original packaging, including the box, dust bag, and any accessories that came with the item.',
    },
    {
      title: 'Damaged or Wrong Items',
      text: 'If you receive a damaged or incorrect item, you are eligible for a free exchange. Please contact us within 48 hours with photos of the issue.',
    },
    {
      title: 'Sale Items',
      text: 'Items purchased on sale or at a discounted price are non-returnable and non-exchangeable unless they are damaged or defective.',
    },
    {
      title: 'Shipping Costs',
      text: 'The customer is responsible for return shipping costs unless the return is due to a seller error (wrong item sent or damaged product).',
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
            Return & Exchange Policy
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>

          <div className="space-y-8">
            {policies.map((item, index) => (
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
              For any questions regarding returns or exchanges, please{' '}
              <Link to="/contact" className="text-black font-medium underline hover:no-underline">
                contact us
              </Link>
              . We are happy to assist you.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ReturnPolicy;

