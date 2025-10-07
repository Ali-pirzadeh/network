const searchProduct = (products, search) => {
  if (!search) return products;
  const searchProduct = products.filter((p) =>
    p.title.toLowerCase().includes(search)
  );
  return searchProduct;
};

const filterProduct = (products, category) => {
  if (!category) return products;
  return products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
};


const filterBrand = (products, brand) => {
  if (!brand) return products;
  return products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
};

const getInitialQuery = (searchParams) => {
  const query = {};
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const brand = searchParams.get("brand");
  if (category) query.category = category;
  if (search) query.search = search;
  if (brand) query.brand = brand;
  return query;
};

export { searchProduct, filterProduct, filterBrand, getInitialQuery };
