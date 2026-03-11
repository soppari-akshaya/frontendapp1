import { useState, useEffect } from "react";
import "./Content.css"
import axios from "axios";

const API_URL=import .meta.env.VITE_API_URL

function Content() {
  //const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };
  const fetchProducts = async () => {
    const url = `${API_URL}/store`;
    const res = await axios.get(url);
    setProducts(res.data);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    // <div>
    //   <h3>Products Page</h3>
    //   <button onClick={decrement}>-</button>
    //   {count}
    //   <button onClick={increment}>+</button>
    //   <hr />
      <div className="row">
        {products.map((product) => (
          <div className="box">
            <img src={`${API_URL}/${product.imageUrl}`} width="300px" alt="" />
            <h3>{product.name}</h3>
            <p>{product.desc}</p>
            <h4>{product.price}</h4> 
            <p><button>Add to Cart</button></p>
            </div>
        ))}
      </div>
     
  );
}
export default Content;