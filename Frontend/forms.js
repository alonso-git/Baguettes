import { getCurrentProduct, setCurrentProduct, setCurrentTransactionType, subscribeToProduct, subscribeToTransactionType } from "./state.js";

// Initialize page
init();
function init() {
  // Load basic elements
  
  const transactionInput = document.querySelector("#transactionInput");

  renderTransactionButtons();
  renderCrudForm();
}

function renderTransactionButtons() {
  const transactionsBtnGrp = document.querySelector("#transactionsBtnGrp");
  const btnTemplate = document.querySelector("#buttonTemplate");

  try {
    const transactions = ["Stock In", "Sale", "Loss"];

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

      if (!getCurrentProduct()) {
        button.disabled = true;
      }

      transactionsBtnGrp.appendChild(node);
    });

  } catch (err) {
    console.error(err);
  }
}

function renderCrudForm(){
  const crudDiv = document.querySelector("#crudDiv");
  const formTemplate = document.querySelector("#crudFormTemplate");
  const crudBtn = document.querySelector("#crudBtnTemplate");
  const crudInput = document.querySelector("#crudInputTemplate");

  try {
    const fields = ["Name", "Listing price"]
    const node = formTemplate.content.cloneNode(true);

    const inputQuantity = node.querySelector("#inputQuantity");
    const submitButton = node.querySelector("#submitBtn");
    const deleteButton = node.querySelector("#deleteBtn");
    const resetButton = node.querySelector("#resetBtn");
    
    if (getCurrentProduct()) {

    }
    inputQuantity.disabled = true;
    submitButton.addEventListener("click", (e) => {
      e.stopPropagation();
      product = getCurrentProduct();

      if (product = null) {
        // Talk to API (create product)
      } else {
        // talk to API (update product)
      }
    });

    deleteButton.addEventListener("click", (e) => {
      e.stopPropagation();
      product = getCurrentProduct();

      // Talk to API (delete product)
    });

    resetButton.addEventListener("click", (e) => {
      e.stopPropagation();
      setCurrentProduct(null);
    });

    crudDiv.appendChild(node);
  } catch {

  }
}

// Create subscriptions
const selectedSpan = document.querySelector("#selectedProduct");
subscribeToProduct(product => {
  selectedSpan.textContent =
  product ? `Selected product: ${product.name}` : "No selected product";
});

const selectedTransaction = document.querySelector("#selectedTransaction");
subscribeToTransactionType(transactionType => {
  if (getCurrentProduct()) {
    selectedTransaction.textContent =
    transactionType ? `Selected transaction type: ${transactionType}` : "No selected transaction";
  }
});


const input = document.getElementById("searchInput");
const resultsContainer = document.getElementById("results");
const template = document.getElementById("resultTemplate");

input.addEventListener("input", async () => {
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
      const card = node.querySelector(".result");
      const nameSpan = node.querySelector(".result-name");
      const button = node.querySelector(".select-btn");

      // 3. Inject data
      nameSpan.textContent = product.name;

      card.addEventListener("click", () => {
        setCurrentProduct(product);
      });

      button.addEventListener("click", (e) => {
        e.stopPropagation();
        setCurrentProduct(product);
      });

      resultsContainer.appendChild(node);
    });

  } catch (err) {
    console.error(err);
  }
});
