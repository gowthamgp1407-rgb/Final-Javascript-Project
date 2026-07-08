var allProducts = [];

fetch("https://fakestoreapi.com/products")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    allProducts = data;
    displayProducts(allProducts);
  })
  .catch(function(error) {
    document.getElementById("products").innerHTML =
      "<div class='error'>❌ Unable to Load Products<br><br>Please try again later.</div>";
  });

function displayProducts(products) {
  var productBox = document.getElementById("products");
  var countBox = document.getElementById("count");

  productBox.innerHTML = "";
  countBox.innerHTML = "Total Products : " + products.length;

  if (products.length === 0) {
    productBox.innerHTML = "<div class='no-products'>No Products Found</div>";
    return;
  }

  products.forEach(function(product, index) {
    productBox.innerHTML += `
      <div class="card">
        <h3>Product ${index + 1}</h3>
        <img src="${product.image}" alt="${product.title}">
        <h2>${product.title}</h2>
        <p>Category : ${product.category}</p>
        <p>Price : $${product.price}</p>
        <p>Rating : ${product.rating.rate} / 5</p>
      </div>
    `;
  });
}

function filterProducts() {
  var searchValue = document.getElementById("searchBox").value.toLowerCase();
  var categoryValue = document.getElementById("categoryBox").value;
  var priceValue = document.getElementById("priceBox").value;

  var result = [];

  allProducts.forEach(function(product) {
    var titleMatch = product.title.toLowerCase().includes(searchValue);

    var categoryMatch;

    if (categoryValue === "all") {
      categoryMatch = true;
    } else {
      categoryMatch = product.category === categoryValue;
    }

    var priceMatch;

    if (priceValue === "all") {
      priceMatch = true;
    } else if (priceValue === "below100") {
      priceMatch = product.price < 100;
    } else if (priceValue === "above100") {
      priceMatch = product.price > 100;
    } else if (priceValue === "above500") {
      priceMatch = product.price > 500;
    }

    if (titleMatch && categoryMatch && priceMatch) {
      result.push(product);
    }
  });

  displayProducts(result);
}

document.getElementById("searchBox").addEventListener("keyup", filterProducts);
document.getElementById("categoryBox").addEventListener("change", filterProducts);
document.getElementById("priceBox").addEventListener("change", filterProducts);