const products = [
  { id: 1, name: "Laptop", description: "High-performance laptop", price: 1200 },
  { id: 2, name: "Phone", description: "Latest smartphone", price: 800 },
  { id: 3, name: "Headphones", description: "Noise cancelling", price: 200 },
]

function ProductList() {

  if (products.length === 0) {
    return <h2>No products available</h2>
  }

  return (
    <div>
      {products.map(product => (
        <div key={product.id} style={{
          border: "1px solid black",
          padding: "10px",
          margin: "10px",
          borderRadius: "8px"
        }}>
          <h3>{product.name}</h3>
          <p>{product.description || "No description"}</p>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductList
