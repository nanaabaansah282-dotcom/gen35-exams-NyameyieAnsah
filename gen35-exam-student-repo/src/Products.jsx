function ProductCard({ name, price, inStock, onAdd }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>GHC{price}</p>
      if ({inStock}){
        <p>In Stock</p>
      }else{
        <p>Out of stock</p>
      }
      <button  onclick={onAdd(name)}>Add</button>
      {/* Step 1: the name (h3) and the price (p) */}
      {/* Step 2: In stock or Out of stock */}
      {/* Step 3: the Add button */}
    </div>
  );
}

function ProductList({ products, onAdd }) {
  // Step 5: if there are no products, show "No products"
  return (
    <ul>
      {products.map((product)=> <li key={product.id}><ProductCard/></li>)
      /* Step 4: one li with a ProductCard for each product */}
    </ul>
  );
}

export { ProductCard, ProductList };
