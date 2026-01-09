const URL = "http://localhost:8000";

async function searchProductsByName(name) {
  const encodedName = encodeURIComponent(name);

  const response = await fetch(
    `${URL}/products/search/${encodedName}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json(); // list of { id, name }
}

async function getProduct(id) {
  const response = await fetch(
    `${URL}/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product record");
  }

  return response.json();
}

async function createProduct(product) {
  const response = await fetch(
    `${URL}/products`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    }
  );

  if (!response.ok) {
    throw new Error("Error creating product")
  }

  return response.json();
}

async function updateProduct(product) {
  const response = await fetch(
    `${URL}/products/${product.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    }
  );

  if (!response.ok) {
    throw new Error("Error updating product");
  }

  return response.json();
}

async function deleteProduct(id) {
  const response = await fetch(
    `${URL}/products/${id}`,
    {
      method: "DELETE", 
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  if (!response.ok) {
    throw new Error("Error deleting product");
  }

  return response.json();
}