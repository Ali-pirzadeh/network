import { createContext, useContext, useEffect, useState } from "react";
import api from "../../server/config";

const ProductContext = createContext();

function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await api.get("/products"));
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

const useProducts = () => {
  const products = useContext(ProductContext);
  return products;
};

const useProductDetails = (id) => {
  const { products } = useContext(ProductContext);
  const result = products.find((product) => String(product.id) === String(id));
  return result;
};

export { useProductDetails, useProducts };

export default ProductsProvider;
