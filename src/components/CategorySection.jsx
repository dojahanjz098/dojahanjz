import { Link } from 'react-router-dom';

const CategorySection = () => {
  const categories = [
    { name: 'Classic Abayas', subtitle: 'Elegant everyday silhouettes', image: '/Black Abaya with Black Work(1).webp', path: '/shop?category=Abaya' },
    { name: 'Luxury Abayas', subtitle: 'Premium stitched designs', image: '/Black Abaya with Maroon Work(1).webp', path: '/shop?category=Abaya' },
    { name: 'Shawl Collection', subtitle: 'Soft graceful layers', image: '/Pink Butterfly Abaya(2).webp', path: '/shop?category=Shawl' },
    { name: 'New Arrivals', subtitle: 'Fresh premium styles', image: '/Blue Embroidered(1).webp', path: '/shop?new=true' },
  ];

  return (
    <section className="bg-white py-10 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 md:mb-10 text-center">
          <p className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-gray-500">Browse Categories</p>
          <h2 className="mt-4 text-2xl font-heading font-semibold text-black md:text-4xl">Shop by Style</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className="group relative overflow-hidden rounded-2xl h-44 sm:h-52 md:h-64 shadow-lg transition duration-300 hover:scale-[1.02]"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold text-lg">{category.name}</h3>
                <p className="text-sm text-gray-200">{category.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
