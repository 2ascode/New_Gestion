const products = {
  initProducts() {
    let productsTable = [];
    let products = localStorage.getItem("products");
    if (!products) {
      localStorage.setItem("products", JSON.stringify([]));
    } else {
      productsTable = JSON.parse(products);
    }
  },

  addProduct() {
    const addProductForm = document.querySelector(".form_add_product");

    if (addProductForm) {
      addProductForm.addEventListener("submit", (e) => {
        e.preventDefault();

        formValidate = true

        const nameField = addProductForm.querySelector("input[name='name']");
        const priceField = addProductForm.querySelector("input[name='price']");
        const qteField = addProductForm.querySelector("input[name='qte']");
        const errorMessage = addProductForm.querySelectorAll(".error_message")

        if (nameField.value == ""){
          errorMessage[0].textContent = "Champs obligatoire , entrez le nom du produit"
          formValidate = false
        }else{
          errorMessage[0].textContent = ""
        }

        if (priceField.value == ""){
          errorMessage[1].textContent = "Champs obligatoire , entrez le prix"
          formValidate = false
        }else{
          errorMessage[1].textContent = ""
        }

        if (qteField.value == ""){
          errorMessage[2].textContent = "Champs obligatoire , entrez la quantité"
          formValidate = false
        }else{
          errorMessage[2].textContent = ""
        }
        
        if (formValidate){
          products.initProducts();
          let productsTable = [];
          let getProductsTable = localStorage.getItem("products");
          if (getProductsTable) {
            productsTable = JSON.parse(getProductsTable);
          }
  
          let newProduct = {
            id: productsTable.length + 1,
            nom: nameField.value,
            prix: priceField.value,
            qte: qteField.value,
            prix_total: priceField.value * qteField.value,
          };
  
          productsTable.push(newProduct);
          console.log(productsTable);
          localStorage.setItem("products", JSON.stringify(productsTable));
          addProductForm.reset();
        }

      });
    }
  },

  displayProducts() {
    let productsTable = [];
    let getProductsTable = localStorage.getItem("products");
    if (getProductsTable) {
      productsTable = JSON.parse(getProductsTable);
    }

    const addProduct = document.getElementById("addProduct");
    let addProductContent = "";
    if (productsTable.length > 0) {
      productsTable.forEach((element) => {
        addProductContent += `
          <tr>
              <td>${element.nom}</td>
              <td>${element.prix}</td>
              <td>${element.qte}</td>
              <td>${element.prix_total}</td>
              <td class="action">
                  <a href="/pomme_city/edit_product.html?id=${element.id}">Modifier</a>
                  <a href="#">Supprimer</a>
              </td>
          </tr>
          `;
      });
      addProduct.innerHTML = addProductContent;
    } else {
      addProduct.innerHTML = `
        <tr>
          <td colspan="5" rowspan="3" class="no_data"> Aucune donnée disponible</td>
        </tr>
      `;
    }
  },

  editProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get("id");

    const editProductForm = document.querySelector(".form_edit_product");

    if (editProductForm) {
      let productsTable = [];
      let getProductsTable = localStorage.getItem("products");
      if (getProductsTable) {
        productsTable = JSON.parse(getProductsTable);
      }
  
      const productToModify = productsTable.find((usr) => usr.id == id);
      const editProductName = editProductForm.querySelector(".form_edit_title")
      console.log(editProductName)

      editProductName.innerHTML +=`${productToModify.nom}`
      
      const nameField = editProductForm.querySelector("input[name='name']");
      const priceField = editProductForm.querySelector("input[name='price']");
      const qteField = editProductForm.querySelector("input[name='qte']");
      const errorMessage = editProductForm.querySelectorAll(".error_message")


      nameField.value = productToModify.nom
      priceField.value = productToModify.prix
      qteField.value = productToModify.qte

      editProductForm.addEventListener("submit", e=> {
        e.preventDefault()

        formValidate = true

        if (nameField.value == ""){
          errorMessage[0].textContent = "Champs obligatoire , entrez le nom du produit"
          formValidate = false
        }else{
          errorMessage[0].textContent = ""
        }

        if (priceField.value == ""){
          errorMessage[1].textContent = "Champs obligatoire , entrez le prix"
          formValidate = false
        }else{
          errorMessage[1].textContent = ""
        }

        if (qteField.value == ""){
          errorMessage[2].textContent = "Champs obligatoire , entrez la quantité"
          formValidate = false
        }else{
          errorMessage[2].textContent = ""
        }
        
        if (formValidate){
          productToModify.nom = nameField.value
          productToModify.prix = priceField.value
          productToModify.qte = qteField.value
          productToModify.prix_total = priceField.value * qteField.value
  
          console.log(productsTable)
  
          localStorage.setItem("products", JSON.stringify(productsTable))
  
          window.location.href = "/pomme_city/product.html"
        }
      });
    }

  },
};

const pathname = window.location.pathname;

if (pathname == "/pomme_city/add_product.html") {
  products.addProduct();
}

if (pathname == "/pomme_city/product.html") {
  products.displayProducts();
}

if (pathname == "/pomme_city/edit_product.html") {
  products.editProduct();
}

