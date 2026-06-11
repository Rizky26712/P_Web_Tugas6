function ProductCard({ product, onClick }) {
  const hargaRupiah = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(product.price * 16000);

  return (
    <div className="card" onClick={onClick}>
      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>{hargaRupiah}</p>

      <p>⭐ {product.rating.rate}</p>
    </div>
  );
}

export default ProductCard;