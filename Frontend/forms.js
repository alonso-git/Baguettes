import { getCurrentProduct, setCurrentProduct, setCurrentTransactionType, subscribeToProduct, subscribeToTransactionType } from "./state.js";

// Initialize page
init();
function init() {
  // Load basic elements
  const product = getCurrentProduct();

  renderTransactionButtons(product);
  renderCrudForm(product);
  renderSearchPanel();
}

function renderTransactionButtons(product) {
  // Use the button template to create multiple buttons and attach listeners that modify state
  const transactionsBtnGrp = document.querySelector("#transactionsBtnGrp");
  const btnTemplate = document.querySelector("#buttonTemplate");

  try {
    const transactions = ["Stock In", "Sale", "Loss"];

    transactionsBtnGrp.innerHTML = "";

    transactions.forEach(transaction => {
      // 1. Clone the template
      const node = btnTemplate.content.cloneNode(true);

      // 2. Query INSIDE the clone (by class this time)
      const button = node.querySelector(".transactionBtn");

      // 3. Inject data
      button.textContent = transaction;

      button.addEventListener("click", (e) => {
        e.stopPropagation();
        setCurrentTransactionType(transaction);
      });

      if (!product) {
        button.disabled = true;
      }

      transactionsBtnGrp.appendChild(node);
    });

  } catch (err) {
    console.error(err);
  }
}

function renderCrudForm(product){
  // Use the form template to create the main CRUD, modifying its behavior depending on state
  const crudDiv = document.querySelector("#crudDiv");
  const formTemplate = document.querySelector("#crudFormTemplate");

  try {
    crudDiv.innerHTML = "";

    const node = formTemplate.content.cloneNode(true);

    const inputQuantity = node.querySelector("#inputQuantity");
    const inputName = node.querySelector("#inputName");
    const inputPrice = node.querySelector("#inputPrice");
    const submitButton = node.querySelector("#submitBtn");
    const deleteButton = node.querySelector("#deleteBtn");
    const resetButton = node.querySelector("#resetBtn");
    
    if (!product) {
      inputQuantity.disabled = true;
    } else {
      inputQuantity.readOnly = true;
      inputQuantity.value = product.quantity;
      inputName.value = product.name;
      inputPrice.value = product.listing_price;
    }
    
    submitButton.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!product) {
        setCurrentProduct(
          await createProduct({
            name: inputName.value,
            listing_price: Number(inputPrice.value)
          })
        );
        await performSearch(document.querySelector("#searchInput"));
      } else {
        setCurrentProduct(
          await updateProduct({
            id: product.id,
            name: inputName.value,
            listing_price: Number(inputPrice.value)
          })
        );
        await performSearch(document.querySelector("#searchInput"));
      }
    });

    deleteButton.addEventListener("click", async (e) => {
      e.stopPropagation();
      product = getCurrentProduct();
      await deleteProduct(product.id)
      // Talk to API (delete product)
      setCurrentProduct(null);
      await performSearch(document.querySelector("#searchInput"));
    });

    resetButton.addEventListener("click", (e) => {
      e.stopPropagation();
      setCurrentProduct(null);
    });

    crudDiv.appendChild(node);
  } catch {

  }
}

function renderSearchPanel(){
  // Attach listener to search input and call the search function over it
  const input = document.getElementById("searchInput");

  input.addEventListener("input", async () => {
    performSearch(input); 
  });
}

async function performSearch(input){
  // Talk to backend to perform search and render results into selectable cards to change state
  const resultsContainer = document.getElementById("results");
  const template = document.getElementById("resultTemplate");

  const query = input.value.trim();

  // Clear previous results
  resultsContainer.innerHTML = "";

  if (query.length === 0) {
    return;
  }

  try {
    const products = await searchProductsByName(query);

    products.forEach(product => {
      // 1. Clone the template
      const node = template.content.cloneNode(true);

      // 2. Query INSIDE the clone (by class this time)
      const nameSpan = node.querySelector(".result-name");
      const button = node.querySelector(".select-btn");

      // 3. Inject data
      nameSpan.textContent = product.name;

      button.addEventListener("click", async (e) => {
        e.stopPropagation();
        const fullProduct = await getProduct(product.id);
        setCurrentProduct(fullProduct);
      });

      resultsContainer.appendChild(node);
    });

  } catch (err) {
    console.error(err);
  }
}

// Create subscriptions
const selectedSpan = document.querySelector("#selectedProduct");
subscribeToProduct(product => {
  selectedSpan.textContent =
  product ? `Selected product: ${product.name}` : "No selected product";
});

subscribeToProduct(product => {
  renderTransactionButtons(product);
  renderCrudForm(product);
});

const selectedTransaction = document.querySelector("#selectedTransaction");
subscribeToTransactionType(transactionType => {
  selectedTransaction.textContent =
  transactionType ? `Selected transaction type: ${transactionType}` : "No selected transaction";
});