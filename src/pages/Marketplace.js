import Navbar from "../components/Navbar";
import CropCard from "../components/CropCard";
import Footer from "../components/Footer";

function Marketplace() {

  const crops = [
    { name: "Tomato", farmer: "Ravi", quantity: "500kg", price: "₹20/kg" },
    { name: "Onion", farmer: "Kumar", quantity: "300kg", price: "₹25/kg" },
    { name: "Chili", farmer: "Lakshmi", quantity: "200kg", price: "₹40/kg" },
    { name: "Potato", farmer: "Arun", quantity: "400kg", price: "₹18/kg" }
  ];

  return (

    <div>

      <Navbar />

      <section className="container mt-5">

        <h2 className="text-center mb-4">
          Crop Marketplace
        </h2>

        {/* Search Bar */}

        <div className="row mb-4">

          <div className="col-md-6">

            <input
              className="form-control"
              placeholder="Search crops..."
            />

          </div>

          <div className="col-md-3">

            <select className="form-control">

              <option>All Categories</option>
              <option>Tomato</option>
              <option>Onion</option>
              <option>Chili</option>
              <option>Potato</option>

            </select>

          </div>

        </div>

        {/* Crop Cards */}

        <div className="row">

          {crops.map((crop, index) => (

            <CropCard
              key={index}
              name={crop.name}
              farmer={crop.farmer}
              quantity={crop.quantity}
              price={crop.price}
            />

          ))}

        </div>

      </section>

      <Footer />

    </div>

  );

}

export default Marketplace;