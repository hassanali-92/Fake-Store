export const getvisible = (products, selectedCat) => {
  if (selectedCat.length === 0) return products;
  return products.filter((p) => selectedCat.includes(p.category));
};
