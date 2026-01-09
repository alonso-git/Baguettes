let currentProduct = null;

const ProductListeners = []

// Getter
export function getCurrentProduct() {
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

let currentTransactionType = null;

const transactionTypeListeners = [];

// Getter
export function getCurrentTransactionaType() {
  return currentTransactionType;
}

// Setter
export function setCurrentTransactionType(transactionType) {
  currentTransactionType = transactionType;

  // Notify changes when state is changed
  notifyTransactionTypeChange();
}

// Subscription
export function subscribeToTransactionType(fn) {
  // Store the function in a list to be notified of changes
  transactionTypeListeners.push(fn);
  fn(currentTransactionType);
}

// Notification
function notifyTransactionTypeChange() {
  // For each function in listeners, execute the function with currentProduct as argument
  transactionTypeListeners.forEach(fn => fn(currentTransactionType))
}