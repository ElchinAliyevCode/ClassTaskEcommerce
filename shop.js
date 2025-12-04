const productCards = document.getElementById("cards-container");

fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    const products = data.products;

    console.log(products);

    let cardsHTML = "";

    products.forEach((product) => {
      cardsHTML += `
        <div class="col-sm-6 col-md-4 col-lg-3 mb-4">
          <div class="card" style="width: 18rem;">
            <img class="card-img-top" src="${product.thumbnail}" alt="${product.title}" />
            <div class="card-body">
              <h5 class="card-title">${product.title}</h5>
              <p class="card-text">${product.description}</p>
              <p class="card-text">${product.price} AZN</p>
              <button class="btn btn-primary" onclick="addToBasket(${product.id})">Add to Basket</button>
            </div>
          </div>
        </div>
      `;
    });

    productCards.innerHTML = cardsHTML;
  });

function addToBasket(productId) {
  fetch(`https://dummyjson.com/products/${productId}`)
    .then(res => res.json())
    .then(product => {
      let basket = JSON.parse(localStorage.getItem('basket')) || [];

      const existingProduct = basket.find(item => item.id === product.id);

      if (existingProduct) {
        alert("This product is already in your basket!");
      } else {
        basket.push(product);
        localStorage.setItem('basket', JSON.stringify(basket));
        alert(`${product.title} has been added to your basket!`);
      }
    })
  }
