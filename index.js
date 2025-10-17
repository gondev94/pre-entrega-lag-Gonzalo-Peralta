// const method = process.argv[2];
// const resource = process.argv[3];

// console.log(`Method: ${method}`);
// console.log(`Resource: ${resource}`);

let [, , method, resource] = process.argv;

method = method.toUpperCase();
resource = resource.toLowerCase();

if (method === "GET" && resource.startsWith("products/")) {
  // const params = resource.split("/");
  const id = resource.split("/")[1];
  id = parseInt(id);
  if (typeof id != "number" && id < 1) {
  }
}

if (method === "GET" && resource === "products") {
  console.log("You requested the list of products");
  // fetch('https://fakestoreapi.com/products')
  //     .then((response)=> response.json())
  //     .then((data) => console.log(data)
  // )

  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  console.log(data);
}
