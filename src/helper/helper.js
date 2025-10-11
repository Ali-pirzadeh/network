const searchProduct = (products, search) => {
  if (!search) return products;
  const normalizedSearch = search.toLowerCase().trim();
  return products.filter((p) =>
    p.title.toLowerCase().includes(normalizedSearch)
  );
};

const filterProduct = (products, category) => {
  if (!category) return products;
  const normalized = category.toLowerCase().trim();
  return products.filter((p) => p.category.toLowerCase() === normalized);
};

const filterBrand = (products, brand) => {
  if (!brand) return products;
  const normalized = brand.toLowerCase().trim();
  return products.filter((p) => p.brand.toLowerCase() === normalized);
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
