const categories = ["all", "electronics", "clothing", "books", "accessories"];

const CategoryFilter = ({ selected, setSelected }) => {
  return (
    <div className="flex gap-3 flex-wrap mb-12">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          className={`px-6 py-2 rounded-full text-sm font-semibold transition
            ${
              selected === cat
                ? "bg-[#005F02] text-white shadow-lg"
                : "bg-white text-[#005F02] border border-[#427A43]/30 hover:bg-[#F2E3BB]"
            }`}
        >
          {cat.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
