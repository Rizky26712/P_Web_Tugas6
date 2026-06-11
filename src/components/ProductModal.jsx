function ProductModal({ product, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">

        <button onClick={onClose}>
          Close
        </button>

        <img
          src={product.image}
          alt={product.title}
        />

        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <h3>${product.price}</h3>

      </div>
    </div>
  );
}

export default ProductModal;