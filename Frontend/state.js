let currentProduct = null;

const ProductListeners = []

// Getter
export function getCurrentProduct(product) {
  return currentProduct;
}

// Setter
export function setCurrentProduct(product) {
  currentProduct = product;

  // Notify changes when state is changed
  notifyProductChange();
}

// Subscription
export function subscribeToProduct(fn) {
  // Store the function in a list to be notified of changes
  ProductListeners.push(fn);
}

// Notification
function notifyProductChange() {
  // For each function in listeners, execute the function with currentProduct as argument
  ProductListeners.forEach(fn => fn(currentProduct))
}

let currentTransaction = null;

const transactionListeners = [];

// Getter
export function getCurrentTransaction(product) {
  return currentTransaction;
}

// Setter
export function setCurrentTransaction(transaction) {
  currentTransaction = transaction;

  // Notify changes when state is changed
  notifyTransactionChange();
}

// Subscription
export function subscribeToTransaction(fn) {
  // Store the function in a list to be notified of changes
  transactionListeners.push(fn);
  fn(currentTransaction);
}

// Notification
function notifyTransactionChange() {
  // For each function in listeners, execute the function with currentProduct as argument
  transactionListeners.forEach(fn => fn(currentTransaction))
}