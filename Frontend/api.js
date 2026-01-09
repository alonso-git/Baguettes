const URL = "http://localhost:8000/";

async function searchProductsByName(name) {
  const encodedName = encodeURIComponent(name);

  const response = await fetch(
    `${URL}products/search/${encodedName}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json(); // list of { id, name }
}

async function getProduct(id) {
  const response = await fetch(
    `${URL}products/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product record");
  }

  return response.json();
 }