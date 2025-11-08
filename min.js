const products = [
  { name: "iPhone 14", brand: "Apple", category: "Mobile", price: 37000, inStock: true, rating: 4.8 },
  { name: "Galaxy S24", brand: "Samsung", category: "Mobile", price: 33000, inStock: false, rating: 4.6 },
  { name: "MacBook Air", brand: "Apple", category: "Laptop", price: 52000, inStock: true, rating: 4.9 },
  { name: "HP Pavilion", brand: "HP", category: "Laptop", price: 27000, inStock: true, rating: 4.3 },
  { name: "Dell XPS", brand: "Dell", category: "Laptop", price: 45000, inStock: false, rating: 4.5 },
  { name: "AirPods Pro", brand: "Apple", category: "Accessories", price: 8000, inStock: true, rating: 4.7 },
  { name: "Galaxy Buds", brand: "Samsung", category: "Accessories", price: 6000, inStock: true, rating: 4.4 },
  { name: "Apple Watch", brand: "Apple", category: "Smart Watch", price: 18000, inStock: false, rating: 4.8 },
  { name: "Fitbit Charge 6", brand: "Fitbit", category: "Smart Watch", price: 9000, inStock: true, rating: 4.2 },
];

let filtercategory = products.filter(product => product.category === "Laptop" && product.rating >= 4.5);
let filterbrand = products.filter(product => product.brand === "Apple" && product.inStock === true);
let filterprice = products.filter(product => product.price < 10000 && product.inStock === true);
let totalPriceInStock = products.filter(product => product.inStock).reduce((total, product) => total + product.price, 0);
let highestRatedProduct = products.reduce((prev, curr) => (curr.rating > prev.rating ? curr : prev));
let availableProductNames = products.filter(product => product.inStock).map(product => product.name);


function printResults(title, data) {
  console.log(title);
  const printProduct = (product) => {
    if (typeof product === "object" && product !== null) {
      console.log(`category: ${product.category} | name: ${product.name} | brand: ${product.brand} | price: ${product.price} | rating: ${product.rating} | inStock: ${product.inStock}`);
    } else {
      console.log(product);
    }};
  if (Array.isArray(data)) {
    data.forEach(printProduct);
  } else {
    printProduct(data);
  }
}


  printResults ("Laptops with rating >= 4.5:", filtercategory);
  printResults("In-stock Apple products:", filterbrand);
  printResults("In-stock products under 10000:", filterprice);
  printResults("Total price of in-stock products:", totalPriceInStock);
  printResults("Highest rated product:", highestRatedProduct);
  printResults("Names of in-stock products:", availableProductNames);
