// import Checkbox from "./Checkbox";
import { categoryTitles } from "../data/categorie";
import Checkbox from "./CheackBox";

const CategriesFilter = ({ selectedCat = [], onchangecat }) => {
  return (
    <div className="h-auto p-5 space-y-2 border border-gray-200 shadow-lg rounded-md">
      <h3 className="font-semibold text-lg mb-2">Category Filter</h3>
      {categoryTitles.map((cat, index) => (
        <Checkbox
          key={index}
          id={`cat-${index}`}
          text={cat}
          checked={selectedCat.includes(cat)}
          onChange={(e) => onchangecat(cat, e.target.checked)}
        />
      ))}
    </div>
  );
};

export default CategriesFilter;
