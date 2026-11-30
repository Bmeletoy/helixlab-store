import ProductCard from './components/ProductCard.jsx'
import { useEffect, useState } from 'react';


function App() {
  const [products, setProducts] = useState([]);
    useEffect(() => {
    async function fetchProducts () {
      const response = await fetch('/api/v1/products');
      const data = await response.json();
      setProducts(data);
    }
      fetchProducts();
    }, []);
  return(
    <main className="p-6">
      <header>
        <h1 className= "text-4xl font-bold text-teal-700">HelixLab Store</h1>
        <p className ="mt-2 text-lg text-gray-400">
          Research reagents for life-science labs
        </p>
     </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
          {products.map((product) => (
            <ProductCard key={product.id} name={product.name}
            gene={product.gene} type={product.type} price={product.price} />
          ))}  
      </div>
    </main>
   
  );
}

export default App;
