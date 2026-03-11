function CropCard({ name, farmer, quantity, price }) {

  return (

    <div className="col-md-4 mb-4">

      <div className="card shadow-sm">

        <img
          src="https://images.unsplash.com/photo-1592928302636-c83cf1e1f30b"
          className="card-img-top"
          alt="crop"
        />

        <div className="card-body">

          <h5 className="card-title">{name}</h5>

          <p>Farmer: {farmer}</p>

          <p>Quantity: {quantity}</p>

          <p className="text-success fw-bold">{price}</p>

          <button className="btn btn-success">
            View Details
          </button>

        </div>

      </div>

    </div>

  );

}

export default CropCard;