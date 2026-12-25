 export default async function getProducts() {
  const response = await fetch('https://fakestoreapi.com/products');

  if (!response.ok) {
    throw new Error(`Error al obtener productos: ${response.status}`);
  }

  const products = await response.json();
  console.log('Productos recibidos:', products);

  return products;

}




