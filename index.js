// const method = process.argv[2];
// const resource = process.argv[3];

// console.log(`Method: ${method}`);
// console.log(`Resource: ${resource}`);

let [, , method, resource, ...params] = process.argv;

method = method.toUpperCase();
resource = resource.toLowerCase();

if (method === "DELETE" && resource.startsWith("products/")) {
  const id = parseInt(resource.split("/")[1]);
    fetch("https://fakestoreapi.com/products/" + id, {
        method: "DELETE",
})
    .then((response) => response.json())
    .then((data)=> console.log(data))
}

if (method === "PUT" && resource.startsWith("products/")) {
  let id = resource.split("/")[1];
  id = parseInt(id);

  const [title, price, category] = params;
  const product = {
    title,
    price,
    category,
  };

  fetch("https://fakestoreapi.com/products/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}

if (method === "POST" && resource === "products") {
  const [title, price, category] = params;
  const product = {
    title,
    price,
    category,
  };
  fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
}

if (method === "GET" && resource.startsWith("products/")) {
  // const params = resource.split("/");
  let id = resource.split("/")[1];
  id = parseInt(id);

  if (isNaN(id) || id <= 0) {
    console.log("Invalid product ID");
  }

  fetch("https://fakestoreapi.com/products/" + id)
    .then((response) => response.json())
    .then((data) => console.log(data));
}

if (method == "GET" && resource === "products") {
  console.log("You requested the list of products");
  // fetch('https://fakestoreapi.com/products')
  //     .then((response)=> response.json())
  //     .then((data) => console.log(data)
  // )

  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  console.log(data);
}
