import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Success = () => {
  useEffect(() => {
    document.title = 'Order Placed | Dojahan';
  }, []);
  return (
    <div className="bg-white text-slate-900">
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
          <svg
            className="h-10 w-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        
        <p className="text-sm uppercase tracking-[0.4em] text-gray-500">Order Confirmed</p>
        <h1 className="mt-4 text-4xl font-heading font-semibold text-black sm:text-5xl">
          Thank you for your purchase
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
          Your order has been placed successfully. We've sent a confirmation email to your inbox with your order details and tracking information.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/"
            className="rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition hover:bg-gray-900"
          >
            Return to Home
          </Link>
          <Link
            to="/shop"
            className="rounded-full border border-gray-300 px-8 py-4 text-sm font-semibold text-black transition hover:bg-gray-50"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Success;