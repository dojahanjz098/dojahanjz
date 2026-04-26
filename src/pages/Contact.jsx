import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const Contact = () => {
  useEffect(() => {
    document.title = 'Contact | Dojahan';
  }, []);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setStatus(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error('Email service not configured');
      setIsSending(false);
      return;
    }

    emailjs.send(serviceId, templateId, {
      from_name: form.name,
      from_email: form.email,
      message: form.message
    }, publicKey)
      .then(() => {
        toast.success('Message Sent Successfully ✅');
        setStatus({ type: 'success', message: 'Thank you! We received your message.' });
        setForm({ name: '', email: '', message: '' });
      })
      .catch((error) => {
        toast.error('Failed to send message ❌');
        setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
        console.error('EmailJS Error:', error);
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="bg-white text-slate-900">
      <main className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <BackButton title="Contact" />
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-heading font-semibold text-black">Let’s connect</h2>
            </div>
            <div className="space-y-4 rounded-[32px] border border-gray-200 bg-gray-50 p-8">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-gray-500">Email</p>
                <p className="mt-2 text-base text-gray-700">dojahanjz@gmail.com</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-gray-500">Phone</p>
                <p className="mt-2 text-base text-gray-700">0333 9968278</p>
              </div>
            </div>
            <div className="mt-8 p-8 rounded-[40px] bg-slate-50 border border-gray-100 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl border border-white bg-white text-center shadow-sm transition hover:shadow-md">
                  <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://www.tiktok.com/@dojahan.official_?_r=1&_t=ZS-95lexuDJtXs" 
                    alt="TikTok QR" 
                    className="mx-auto mb-4 w-40 h-40 md:w-52 md:h-52 rounded-xl" 
                  />
                  <p className="text-xs font-bold uppercase tracking-wider text-black">Scan for TikTok</p>
                </div>
                <div className="p-6 rounded-3xl border border-white bg-white text-center shadow-sm transition hover:shadow-md">
                  <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://www.instagram.com/dojahan.official/" 
                    alt="Instagram QR" 
                    className="mx-auto mb-4 w-40 h-40 md:w-52 md:h-52 rounded-xl" 
                  />
                  <p className="text-xs font-bold uppercase tracking-wider text-black">Scan for Instagram</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-gray-200 bg-gray-50 p-8 shadow-sm">
            <h2 className="text-2xl font-heading font-semibold text-black">Send a message</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <label className="block text-sm text-slate-700">
                Name
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </label>
              <label className="block text-sm text-slate-700">
                Email
                <input
                  required
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </label>
              <label className="block text-sm text-slate-700">
                Message
                <textarea
                  required
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  className="mt-3 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </label>
              <button 
                disabled={isSending}
                className="w-full rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
              {status && (
                <p className={`mt-4 text-center text-sm font-medium ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;