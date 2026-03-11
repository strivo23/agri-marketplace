function HeroSection() {

  return (

    <section className="container mt-5">

      <div className="row align-items-center">

        {/* LEFT SIDE TEXT */}

        <div className="col-md-6">

          <h1 className="fw-bold">

            Digital Marketplace for
            <span className="text-success"> Farmers </span>
            & Buyers

          </h1>

          <p className="mt-3 text-muted">

            Farmers can list crops before harvest and buyers can connect
            directly to purchase fresh produce.

          </p>

          <div className="mt-4">

            <button className="btn btn-success me-3">
              Browse Crops
            </button>

            <button className="btn btn-outline-success">
              Add Your Crop
            </button>

          </div>

        </div>


        {/* RIGHT SIDE IMAGE */}

        <div className="col-md-6 text-center">

          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
            alt="farm"
            className="img-fluid rounded"
          />

        </div>

      </div>

    </section>

  );

}

export default HeroSection;