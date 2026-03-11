import CropCard from "./CropCard";

function CropList() {

  const crops = [
    { name: "Tomato", farmer: "Ravi", quantity: "500kg", price: "₹20/kg" },
    { name: "Onion", farmer: "Kumar", quantity: "300kg", price: "₹25/kg" },
    { name: "Chili", farmer: "Lakshmi", quantity: "200kg", price: "₹40/kg" }
  ];

  return (

    <section className="container mt-5">

      <h2 className="text-center mb-4">
        Latest Crop Listings
      </h2>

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

  );

}

export default CropList;