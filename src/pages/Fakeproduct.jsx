import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loader from "../pages/Loader";

function Fakeproduct() {
  const [Fakeproducts, setFakeProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => {
        setFakeProducts(res.data);
        setLoading(false);
      })
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <div className="d-flex flex-wrap justify-content-center gap-3 align-content-center ">
        {Fakeproducts.map(product => (
          <div key={product.id} className="card p-3 shadow rounded" style={{ width: "18rem"}}>
            <img className="card-img-top" src={product.image[0]} alt={product.title}  width={100} height={100} />
            <div className="card-body">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text">{product.price}</p>
              <Link to={`/details/${product.id}`} className="btn btn-primary">
                See More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Fakeproduct;
