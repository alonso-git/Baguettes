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

async function performStockIn(transaction){
  console.log("Fuck ooffff");
  const response = await fetch(
    `${URL}/transactions/stock_in`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(transaction)
    }
  );

  if (!response.ok) {
    throw new Error("Error performing stock in");
  }

  return response.json();
}

// AI generated code (Google Gemini) based on my previous one.
// --- PEGAR AL FINAL DE api.js ---

async function performSale(transaction){
  const response = await fetch(
    `${URL}/transactions/sale`, 
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transaction)
    }
  );

  if (!response.ok) {
    throw new Error("Error performing sale");
  }
  return response.json();
}

async function performLoss(transaction){
  const response = await fetch(
    `${URL}/transactions/loss`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transaction)
    }
  );

  if (!response.ok) {
    throw new Error("Error performing loss");
  }
  return response.json();
}

// --- PEGAR AL FINAL DE api.js ---

async function retrieveStockIn(productId) {
  const response = await fetch(`${URL}/transactions/stock_in/${productId}`);
  // Si da 404 (no hay historial), devolvemos array vacío para no romper el front
  if (response.status === 404) return [];
  if (!response.ok) throw new Error("Error fetching stock in");
  return response.json();
}

async function retrieveSale(productId) {
  const response = await fetch(`${URL}/transactions/sale/${productId}`);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error("Error fetching sales");
  return response.json();
}

async function retrieveLoss(productId) {
  const response = await fetch(`${URL}/transactions/loss/${productId}`);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error("Error fetching losses");
  return response.json();
}