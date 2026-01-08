import { setCurrentProduct, setCurrentTransaction, subscribeToProduct, subscribeToTransaction } from "./state.js";

// Initialize page
init();
function init() {
  // Load basic elements
  const crudForm = document.querySelector("#crudInput");
  const transactionsBtnGrp = document.querySelector("#transactionsBtnGrp");
  const btnTemplate = document.querySelector("#buttonTemplate");
  const transactionInput = document.querySelector("#transactionInput");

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
        setCurrentTransaction(transaction);
      });

      transactionsBtnGrp.appendChild(node);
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

const selectedTransaction = document.querySelector("#selectedTransaction");
subscribeToTransaction(transaction => {
  selectedTransaction.textContent =
  transaction ? `Selected transaction: ${transaction}` : "No selected transaction";
  console.log("Notified");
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
