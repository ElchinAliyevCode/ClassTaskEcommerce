const productsInBasket = JSON.parse(localStorage.getItem("basket")) || [];

let cardsHTML = "";

if (productsInBasket.length > 0) {
  productsInBasket.forEach((product, index) => {
    cardsHTML += `
      <div class="col-sm-6 col-md-4 col-lg-3 mb-4">
        <div class="card" style="width: 18rem;">
          <img class="card-img-top" src="${product.thumbnail}" alt="${product.title}" />
          <div class="card-body">
            <h5 class="card-title">${product.title}</h5>
            <p class="card-text">${product.description}</p>
            <p class="card-text">${product.price} AZN</p>
            <button class="btn btn-danger" onclick="removeFromBasket(${index})">Delete</button>
          </div>
        </div>
      </div>
    `;
  });
} else {
  cardsHTML = "<p>Your basket is empty!</p>";
}

function removeFromBasket(productIndex) {
  productsInBasket.splice(productIndex, 1);

  localStorage.setItem("basket", JSON.stringify(productsInBasket));

  updateBasketDisplay();
}

function updateBasketDisplay() {
  let updatedHTML = "";

  if (productsInBasket.length > 0) {
    productsInBasket.forEach((product, index) => {
      updatedHTML += `
        <div class="col-sm-6 col-md-4 col-lg-3 mb-4">
          <div class="card" style="width: 18rem;">
            <img class="card-img-top" src="${product.thumbnail}" alt="${product.title}" />
            <div class="card-body">
              <h5 class="card-title">${product.title}</h5>
              <p class="card-text">${product.description}</p>
              <p class="card-text">${product.price} AZN</p>
              <button class="btn btn-danger" onclick="removeFromBasket(${index})">Delete</button>
            </div>
          </div>
        </div>
      `;
    });
  } else {
    updatedHTML = "<p>Your basket is empty!</p>";
  }

  document.getElementById('cards-container').innerHTML = updatedHTML;
}

updateBasketDisplay();
