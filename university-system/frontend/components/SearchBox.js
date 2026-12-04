"use client";
export default function SearchBox({ value, onChange, placeholder = "Хайх..." }) {
  return (
    <div className="search">
      <span className="search-icon">🔍</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {value && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange("")}>
          Цэвэрлэх
        </button>
      )}
    </div>
  );
}