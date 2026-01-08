async function searchProductsByName(name) {
  const encodedName = encodeURIComponent(name);

  const response = await fetch(
    `http://localhost:8000/products/search/${encodedName}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json(); // list of { id, name }
}
