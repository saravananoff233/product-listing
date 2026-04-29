const BASE = "http://localhost:5000/products";

export const getProducts = async () => {
  const res = await fetch(BASE);
  return res.json();
};

export const addProduct = async (data) => {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateProduct = async (id, data) => {
  await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const deleteProduct = async (id) => {
  await fetch(`${BASE}/${id}`, {
    method: "DELETE",
  });
};