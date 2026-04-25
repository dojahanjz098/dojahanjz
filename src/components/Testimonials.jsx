import { useState, useEffect, useMemo } from 'react';
import { Star } from 'lucide-react';
import toast from 'react-hot-toast';

const allReviews = [
  { name: 'Ayesha Khan', rating: 5, text: 'Abaya bohat elegant hai, stitching zabardast. Highly recommend!', product: 'Abaya', daysAgo: 2 },
  { name: 'Sana Ali', rating: 5, text: 'Same as picture, quality bohat achi. Will order again.', product: 'Hijab', daysAgo: 5 },
  { name: 'Mahnoor', rating: 4, text: 'Delivery fast thi aur shawl bohat soft tha. Love it!', product: 'Shawl', daysAgo: 1 },
  { name: 'Iqra Sheikh', rating: 5, text: 'Premium hijab, highly recommend. Color bilkul same hai.', product: 'Hijab', daysAgo: 3 },
  { name: 'Fatima Noor', rating: 5, text: 'Fabric quality amazing hai. Abaya fit perfect aaya.', product: 'Abaya', daysAgo: 7 },
  { name: 'Laiba Khan', rating: 4, text: 'Scarf bohat piyara hai. Packaging bhi premium thi.', product: 'Scarf', daysAgo: 4 },
  { name: 'Zainab Ahmed', rating: 5, text: 'Best abaya I have ever bought. Worth every rupee.', product: 'Abaya', daysAgo: 10 },
  { name: 'Hira Malik', rating: 3, text: 'Achha hai lekin color thora different tha. Still nice.', product: 'Hijab', daysAgo: 6 },
  { name: 'Maryam Raza', rating: 5, text: 'Shawl itna soft hai ke dil khush ho gaya. Mashallah!', product: 'Shawl', daysAgo: 2 },
  { name: 'Rabia Qureshi', rating: 5, text: 'Customer service bohat achi. Quick response aur help.', product: 'Abaya', daysAgo: 8 },
  { name: 'Nida Hussain', rating: 4, text: 'Hijab material premium hai. Breathable and comfortable.', product: 'Hijab', daysAgo: 12 },
  { name: 'Sadia Rehman', rating: 5, text: 'Eid ke liye order kiya tha. Sab ne pocha kahan se liya.', product: 'Abaya', daysAgo: 14 },
  { name: 'Kiran Shah', rating: 4, text: 'Scarf print unique hai. Bohat elegant lagta hai wear karne pe.', product: 'Scarf', daysAgo: 3 },
  { name: 'Amina Farooq', rating: 5, text: 'First time order kiya aur impressed hoon. Packaging A+', product: 'Shawl', daysAgo: 9 },
  { name: 'Tuba Iqbal', rating: 5, text: 'Abaya stitching flawless hai. Koi thread bhi nahi nikla.', product: 'Abaya', daysAgo: 1 },
  { name: 'Fiza Khalid', rating: 4, text: 'Hijab length perfect hai. Easy to style and drape.', product: 'Hijab', daysAgo: 5 },
  { name: 'Hafsa Tariq', rating: 5, text: 'Luxury feel at affordable price. My new favorite brand!', product: 'Abaya', daysAgo: 11 },
  { name: 'Mehwish Javed', rating: 5, text: 'Shawl gift ki thi, friend bohat khush hui. Quality top class.', product: 'Shawl', daysAgo: 7 },
  { name: 'Areeba Ansari', rating: 4, text: 'Scarf fabric silky hai. Summer mein bhi comfortable.', product: 'Scarf', daysAgo: 4 },
  { name: 'Sumbal Naeem', rating: 5, text: 'Black abaya bohat classy hai. Office wear ke liye best.', product: 'Abaya', daysAgo: 6 },
  { name: 'Yusra Khan', rating: 3, text: 'Average experience. Delivery time thora zyada laga.', product: 'Hijab', daysAgo: 15 },
  { name: 'Bushra Akram', rating: 5, text: 'Bohat hi khoobsurat abaya. Sister ne bhi order kar diya.', product: 'Abaya', daysAgo: 2 },
  { name: 'Dua Malik', rating: 5, text: 'Premium hijab, non-slip and easy to manage. Love it!', product: 'Hijab', daysAgo: 3 },
  { name: 'Emaan Siddiqui', rating: 4, text: 'Shawl warm and soft. Winter collection bohat achi.', product: 'Shawl', daysAgo: 8 },
  { name: 'Ghazala Rao', rating: 5, text: 'Scarf colors vibrant hain. Wash karne ke baad bhi same.', product: 'Scarf', daysAgo: 5 },
  { name: 'Hajra Butt', rating: 5, text: 'Abaya design unique hai. Market mein kahi nahi mila.', product: 'Abaya', daysAgo: 9 },
  { name: 'Inaya Sheikh', rating: 4, text: 'Hijab quality good hai. Price ke hisaab se best.', product: 'Hijab', daysAgo: 4 },
  { name: 'Javeria Khan', rating: 5, text: 'Shawl itna lightweight ke feel hi nahi hota. Amazing!', product: 'Shawl', daysAgo: 1 },
  { name: 'Kashaf Ali', rating: 5, text: 'Scarf matching mein 3 order kiye. Sab perfect hain.', product: 'Scarf', daysAgo: 6 },
  { name: 'Laraib Hussain', rating: 4, text: 'Abaya length bilkul sahi hai. Tall girls ke liye ideal.', product: 'Abaya', daysAgo: 10 },
  { name: 'Madiha Iqbal', rating: 5, text: 'Hijab collection bohat vast hai. Har color available.', product: 'Hijab', daysAgo: 3 },
  { name: 'Nashitah Farooq', rating: 5, text: 'Shawl texture dreamy hai. Gift ke liye perfect choice.', product: 'Shawl', daysAgo: 7 },
  { name: 'Omaima Tariq', rating: 4, text: 'Scarf easy to tie. Beginners ke liye bhi suitable.', product: 'Scarf', daysAgo: 12 },
  { name: 'Palwasha Khan', rating: 5, text: 'Abaya fabric breathable hai. Garmi mein bhi comfortable.', product: 'Abaya', daysAgo: 2 },
  { name: 'Quratulain', rating: 5, text: 'Premium quality hijab. Will definitely repurchase.', product: 'Hijab', daysAgo: 5 },
  { name: 'Ramsha Javed', rating: 4, text: 'Shawl fringe detailing bohat pyari hai. Elegant look.', product: 'Shawl', daysAgo: 8 },
  { name: 'Samreen Ahmed', rating: 5, text: 'Scarf print modern hai. Western outfits ke saath bhi jachta.', product: 'Scarf', daysAgo: 4 },
  { name: 'Tayyaba Rizvi', rating: 5, text: 'Black abaya must-have hai. Classic and timeless piece.', product: 'Abaya', daysAgo: 6 },
  { name: 'Urooj Sheikh', rating: 3, text: 'Hijab achha hai lekin thora slip hota hai. Grip chahiye.', product: 'Hijab', daysAgo: 9 },
  { name: 'Vania Khan', rating: 5, text: 'Shawl bohat hi soft and luxurious. 10/10 recommend.', product: 'Shawl', daysAgo: 1 },
  { name: 'Wajeeha Noor', rating: 5, text: 'Scarf material premium. Already ordered 2 more colors.', product: 'Scarf', daysAgo: 3 },
  { name: 'Zoha Iqbal', rating: 4, text: 'Abaya cutting perfect hai. Size guide accurate thi.', product: 'Abaya', daysAgo: 11 },
  { name: 'Afreen Akhtar', rating: 5, text: 'Hijab itna comfortable ke din bhar wear kar saktay hain.', product: 'Hijab', daysAgo: 7 },
  { name: 'Beena Tariq', rating: 5, text: 'Shawl gift wrapping bohat pyari thi. Unboxing experience A+', product: 'Shawl', daysAgo: 5 },
  { name: 'Chandni Rao', rating: 4, text: 'Scarf quality good. Would love more floral prints.', product: 'Scarf', daysAgo: 14 },
  { name: 'Farah Khan', rating: 5, text: 'Abaya embroidery bohat fine hai. Handcrafted jaisa feel.', product: 'Abaya', daysAgo: 2 },
  { name: 'Hina Bashir', rating: 5, text: 'New collection bohat khoobsurat. Waiting for next drop!', product: 'Hijab', daysAgo: 4 },
  { name: 'Iffat Malik', rating: 4, text: 'Shawl warm but not heavy. Perfect for Karachi winters.', product: 'Shawl', daysAgo: 6 },
  { name: 'Jannat Ali', rating: 5, text: 'Scarf my go-to accessory now. Versatile and chic.', product: 'Scarf', daysAgo: 8 },
  { name: 'Kausar Sheikh', rating: 5, text: 'Best modest fashion brand in Pakistan. Dojahan rocks!', product: 'Abaya', daysAgo: 3 },
];

const RATING_DISTRIBUTION = {
  5: 32,
  4: 12,
  3: 4,
  2: 1,
  1: 1,
};

const OVERALL_RATING = 4.8;

const getTimeAgo = (days) => {
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 14) return '1 week ago';
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return '1 month ago';
};

const StarRow = ({ rating, size = 4, interactive = false, onRate }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onRate?.(star)}
        className={interactive ? 'cursor-pointer hover:scale-110 transition' : 'cursor-default'}
      >
        <Star
          size={size === 4 ? 14 : size === 5 ? 20 : 10}
          className={star <= rating ? 'fill-purple-500 text-purple-500' : 'text-gray-300'}
        />
      </button>
    ))}
  </div>
);

const RatingBar = ({ stars, count, total }) => (
  <div className="flex items-center gap-2">
    <span className="text-gray-600 text-xs w-4">{stars}</span>
    <div className="flex-1 rounded-full bg-gray-200 h-2">
      <div
        className="h-full rounded-full bg-purple-500 transition-all duration-700"
        style={{ width: `${(count / total) * 100}%` }}
      />
    </div>
    <span className="text-gray-500 text-xs w-6">{count}</span>
  </div>
);

const ReviewCard = ({ review }) => (
  <div className="pb-5 mb-5 border-b last:border-0 last:pb-0 last:mb-0">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold shrink-0 text-sm">
        {review.name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-semibold text-black truncate text-sm">{review.name}</p>
          <span className="text-gray-400 shrink-0 text-xs">{getTimeAgo(review.daysAgo)}</span>
        </div>
        <div className="mt-0.5">
          <StarRow rating={review.rating} />
        </div>
        <p className="text-gray-600 mt-1.5 text-sm leading-6">{review.text}</p>
        <p className="text-gray-400 mt-1 text-xs">Purchased: {review.product}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [visibleReviews, setVisibleReviews] = useState([]);
  const [userReviews, setUserReviews] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    product: 'Abaya',
    rating: 0,
    text: '',
  });

  const totalReviews = allReviews.length + userReviews.length;

  // Load user reviews from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('dojahan_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        setUserReviews(parsed);
      }
    } catch {
      setUserReviews([]);
    }
  }, []);

  // Combine and show reviews: user reviews first, then random default reviews
  useEffect(() => {
    const defaultShuffled = [...allReviews].sort(() => Math.random() - 0.5);
    const combined = [...userReviews, ...defaultShuffled].slice(0, 5);
    setVisibleReviews(combined);

    const interval = setInterval(() => {
      const reshuffled = [...allReviews].sort(() => Math.random() - 0.5);
      setVisibleReviews([...userReviews, ...reshuffled].slice(0, 5));
    }, 3600000); // 1 hour

    return () => clearInterval(interval);
  }, [userReviews]);

  const handleRate = (star) => {
    setFormData((prev) => ({ ...prev, rating: star }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.text.trim() || formData.rating === 0) {
      toast.error('Please fill all fields and select a rating');
      return;
    }

    const newReview = {
      name: formData.name.trim(),
      rating: formData.rating,
      text: formData.text.trim(),
      product: formData.product,
      daysAgo: 0,
    };

    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    localStorage.setItem('dojahan_reviews', JSON.stringify(updated));

    toast.success('Review submitted successfully');
    setSubmitted(true);
    setFormData({ name: '', product: 'Abaya', rating: 0, text: '' });
  };

  return (
    <section className="bg-white py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Review Panel */}
          <div className="md:col-span-2 bg-white rounded-3xl shadow-md p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-semibold text-black">Reviews</h3>

            {/* Overall Rating */}
            <div className="mt-6 flex items-end gap-3">
              <span className="text-4xl md:text-5xl font-bold text-black">{OVERALL_RATING}</span>
              <div className="mb-1">
                <StarRow rating={Math.round(OVERALL_RATING)} />
                <p className="text-sm text-gray-500 mt-1">out of 5.0</p>
              </div>
            </div>

            {/* Rating Bars */}
            <div className="mt-6 space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <RatingBar
                  key={stars}
                  stars={stars}
                  count={RATING_DISTRIBUTION[stars]}
                  total={totalReviews}
                />
              ))}
            </div>

            {/* Visible Reviews */}
            <div className="mt-8">
              {visibleReviews.map((review, index) => (
                <ReviewCard key={`${review.name}-${index}`} review={review} />
              ))}
            </div>

            {/* Read All Button */}
            <button className="mt-4 w-full rounded-full border border-gray-200 bg-white py-3 text-sm font-semibold text-black transition hover:bg-gray-50 hover:border-gray-300">
              Read All {totalReviews} Reviews
            </button>
          </div>

          {/* Review Form */}
          <div className="bg-white rounded-3xl shadow-md p-6 md:p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mb-4">
                  <Star size={28} className="fill-purple-500 text-purple-500" />
                </div>
                <h3 className="text-lg font-semibold text-black">Thank you for your review</h3>
                <p className="text-2xl mt-1">❤️</p>
                <p className="text-sm text-gray-500 mt-2">Your feedback helps us improve.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-medium text-purple-600 hover:text-purple-700 transition"
                >
                  Write another review
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-black">Write a Review</h3>
                <p className="text-sm text-gray-500 mt-1">Share your experience with Dojahan</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-black mb-1.5">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-1.5">Product Type</label>
                    <select
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition bg-white"
                    >
                      <option>Abaya</option>
                      <option>Hijab</option>
                      <option>Shawl</option>
                      <option>Scarf</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-1.5">Rating</label>
                    <StarRow rating={formData.rating} size={5} interactive onRate={handleRate} />
                    {formData.rating === 0 && (
                      <p className="text-xs text-gray-400 mt-1">Click a star to rate</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-1.5">Review Message</label>
                    <textarea
                      name="text"
                      value={formData.text}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about quality, fabric, delivery..."
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white rounded-xl h-12 text-sm font-semibold hover:opacity-90 transition"
                  >
                    Submit Review
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

