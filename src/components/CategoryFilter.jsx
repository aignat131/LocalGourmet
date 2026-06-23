const categories = [
  { key: null, label: 'All' },
  { key: 'pizza', label: 'Pizza' },
  { key: 'burger', label: 'Burgers' },
  { key: 'sides', label: 'Sides' },
  { key: 'drinks', label: 'Drinks' },
]

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex gap-2 justify-center flex-wrap">
      {categories.map(cat => (
        <button
          key={cat.label}
          onClick={() => onChange(cat.key)}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
            active === cat.key
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/25'
              : 'bg-white text-stone-600 border border-stone-200 hover:border-amber-300 hover:text-amber-600'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}
