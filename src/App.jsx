import "./App.css";
import { Route, Routes } from "react-router-dom";
import Product from "./page/Product";
import ProductDetail from "./page/ProductDetail";
import PageNotFound from "./page/404";
import Layout from "./component/layout/Layout";
import ProductsProvider from "./component/context/ContextProvider";

function App() {
  return (
    <ProductsProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="product" element={<Product />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Layout>
    </ProductsProvider>
  );
}

export default App;
