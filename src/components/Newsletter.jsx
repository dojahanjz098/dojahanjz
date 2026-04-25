const Newsletter = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-gray-200 bg-white px-8 py-12 text-center shadow-sm sm:px-12">
        <p className="text-sm uppercase tracking-[0.4em] text-gray-500">Stay connected</p>
        <h2 className="mt-4 text-3xl font-heading font-semibold text-black sm:text-4xl">Join the Dojahan newsletter</h2>
        <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
          Receive styling notes, new arrivals, and limited edition releases curated for the modern modest wardrobe.
        </p>
        <form className="mt-8 flex flex-col gap-4 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-full border border-gray-300 bg-gray-50 px-5 py-4 text-sm text-slate-900 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
          />
          <button className="rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition hover:bg-gray-900">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;