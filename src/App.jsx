import { useState } from "react";
import CategriesFilter from "./components/CategriesFilter";
import Products from "./components/Products";
import { products } from "./data/product";
import { getvisible } from "./data/producted-filter";

function App() {
  const [selectedCat, setSelectedCat] = useState([]);

  const onchangecat = (category, isChecked) => {
    if (isChecked) {
      setSelectedCat([...selectedCat, category]);
    } else {
      setSelectedCat(selectedCat.filter((cat) => cat !== category));
    }
  };

  const filterProducts = getvisible(products, selectedCat);

  return (
    <div className="p-4">
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-2">
          <CategriesFilter selectedCat={selectedCat} onchangecat={onchangecat} />
        </div>
        <div className="col-span-10">
          <Products products={filterProducts} />


          
        </div>
      </div>
    </div>
  );
}

export default App;
