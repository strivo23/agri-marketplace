function CropCategories() {

  const crops = [
    "Tomato",
    "Onion",
    "Chili",
    "Potato",
    "Rice",
    "Wheat",
    "Fruits",
    "Vegetables"
  ];

  return (

    <section className="container mt-5">

      <h2 className="text-center mb-4">
        Browse Crop Categories
      </h2>

      <div className="row">

        {crops.map((crop, index) => (

          <div className="col-md-3 mb-4" key={index}>

            <div className="card text-center shadow-sm p-3">

              <h5 className="text-success">
                {crop}
              </h5>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default CropCategories;