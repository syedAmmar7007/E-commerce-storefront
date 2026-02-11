const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[#427A43]/20 hover:shadow-2xl transition-all duration-300">
      {/* Image */}
      <div className="relative h-60 overflow-hidden bg-[#F2E3BB]">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Category */}
        <span className="absolute top-4 left-4 bg-white/90 px-4 py-1 rounded-full text-xs font-semibold text-[#005F02]">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-[#005F02] line-clamp-1">
          {product.title}
        </h3>

        <p className="mt-2 text-2xl font-bold text-[#427A43]">
          ${product.price}
        </p>

        <button
          className="mt-6 w-full rounded-xl bg-[#005F02] text-white py-3 font-semibold 
                     hover:bg-[#427A43] active:scale-95 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
