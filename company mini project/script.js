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

  products.forEach(function(product) {
    productBox.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>Price : $${product.price}</p>
        <p>Rating : ${product.rating.rate} / 5</p>
        <button class="buy-btn">Buy Now</button>
      </div>
    `;
  });
}

function filterProducts() {
  var searchValue = document.getElementById("searchBox").value.toLowerCase();
  var categoryValue = document.getElementById("categoryBox").value;

  var result = [];

  allProducts.forEach(function(product) {
    var titleMatch = product.title.toLowerCase().includes(searchValue);

    var categoryMatch;

    if (categoryValue === "all") {
      categoryMatch = true;
    } else {
      categoryMatch = product.category === categoryValue;
    }

    if (titleMatch && categoryMatch) {
      result.push(product);
    }
  });

  displayProducts(result);
}

document.getElementById("searchBox").addEventListener("keyup", filterProducts);
document.getElementById("categoryBox").addEventListener("change", filterProducts);