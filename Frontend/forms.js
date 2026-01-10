import { getCurrentProduct, getCurrentTransaction, getCurrentTransactionType, setCurrentProduct, setCurrentTransaction, setCurrentTransactionType, subscribeToProduct, subscribeToTransaction, subscribeToTransactionType } from "./state.js";

// Initialize page
init();
function init() {
  // Load basic elements
  const product = getCurrentProduct();

  renderTransactionButtons(product);
  renderCrudForm(product);
  renderSearchPanel();
  renderTransactionForm(getCurrentTransactionType(), getCurrentTransaction());
}
// UI functions

// MORE AI code.
function renderTransactionButtons(product) {
  const transactionsBtnGrp = document.querySelector("#transactionsBtnGrp");
  const btnTemplate = document.querySelector("#buttonTemplate");
  
  // 1. LEER ESTADO ACTUAL (Memoria)
  const currentType = getCurrentTransactionType(); 

  try {
    const transactionTypes = [
      {id: "STOCK_IN", label: "Stock In"},
      {id: "SALE", label: "Sale"},
      {id: "LOSS", label: "Loss"}
    ];

    transactionsBtnGrp.innerHTML = "";

    transactionTypes.forEach(type => {
      const node = btnTemplate.content.cloneNode(true);
      const button = node.querySelector(".transactionBtn");

      button.textContent = type.label;
      button.dataset.id = type.id;

      // 2. APLICAR ESTADO VISUAL INMEDIATO
      // Si este botón coincide con el tipo seleccionado en el estado, lo pintamos activo.
      if (type.id === currentType) {
         button.classList.add('btn-secondary');
         button.classList.remove("btn-dark");
      } else {
         button.classList.add("btn-dark");
         button.classList.remove("btn-secondary");
      }

      button.addEventListener("click", (e) => {
        e.stopPropagation();
        setCurrentTransactionType(type.id);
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
  } catch (err) {
    console.log(err);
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

// --- REEMPLAZAR EN forms.js ---

// --- REEMPLAZAR EN forms.js ---

// --- REEMPLAZAR EN forms.js ---

function renderTransactionForm(type, transaction = null) {
  const transactionDiv = document.querySelector("#transactionDiv");
  const formTemplate = document.querySelector("#transactionsFormTemplate");

  try {
    transactionDiv.innerHTML = "";
    if (!type) return;

    const node = formTemplate.content.cloneNode(true);
    const product = getCurrentProduct();

    // Referencias a campos opcionales
    const fieldUnitCost = node.querySelector("#fieldUnitCost");
    const fieldSalePrice = node.querySelector("#fieldSalePrice");
    const fieldLossReason = node.querySelector("#fieldLossReason");
    
    // 1. Mostrar campos según tipo
    switch (type) {
      case "STOCK_IN": fieldUnitCost.classList.remove("d-none"); break;
      case "SALE": fieldSalePrice.classList.remove("d-none"); break;
      case "LOSS": fieldLossReason.classList.remove("d-none"); break;
    }

    // 2. Valores por defecto (Modo Creación)
    if (product) node.querySelector("#inputTransProduct").value = product.name;
    node.querySelector("#inputTime").value = new Date().toLocaleTimeString();

    // 3. Referencias a inputs clave
    const inputQty = node.querySelector("#inputTransQuantity");
    const inputResp = node.querySelector("#inputResponsible");
    const submitBtn = node.querySelector("#submitTransBtn");
    const clearBtn = node.querySelector("#clearTransBtn");

    // ============================================================
    // LÓGICA DE MODO LECTURA (Si hay transacción seleccionada)
    // ============================================================
    if (transaction) {
      // A. Rellenar datos comunes
      inputResp.value = transaction.responsible;
      node.querySelector("#inputTime").value = new Date(transaction.timestamp).toLocaleString();
      
      // B. Rellenar datos específicos y Cantidad
      if (type === "STOCK_IN") {
        inputQty.value = transaction.quantity_received;
        node.querySelector("#inputTransCost").value = transaction.unit_cost;
      } 
      else if (type === "SALE") {
        inputQty.value = transaction.quantity_sold;
        node.querySelector("#inputTransPrice").value = transaction.unit_price || 0; 
      } 
      else if (type === "LOSS") {
        inputQty.value = transaction.quantity_lost;
        node.querySelector("#inputTransReason").value = transaction.description;
      }

      // C. Bloquear UI
      submitBtn.disabled = true; 
      submitBtn.textContent = "View Mode"; 
      
      const allInputs = node.querySelectorAll("input");
      allInputs.forEach(input => input.disabled = true);
      
      clearBtn.disabled = false;
      clearBtn.textContent = "Back to Create";
    }

    // ============================================================
    // LISTENERS
    // ============================================================
    
    // 1. Submit (Solo funciona si NO estamos en modo lectura)
    submitBtn.addEventListener("click", async (e) => {
      if (transaction) return; 
      
      e.preventDefault();
      e.stopPropagation();

      const form = e.target.closest("form");
      const currentProduct = getCurrentProduct();

      if (!currentProduct) {
          alert("Error: No product selected");
          return;
      }

      // Valores comunes
      const rawQuantity = form.querySelector("#inputTransQuantity").value;
      const responsible = form.querySelector("#inputResponsible").value;
      const quantity = rawQuantity ? Number(rawQuantity) : 0;

      try {
        switch (type) {
          case "STOCK_IN":
            await performStockIn({
              product_id: currentProduct.id,
              responsible: responsible,
              quantity_received: quantity,
              unit_cost: Number(form.querySelector("#inputTransCost").value)
            });
            break;

          case "SALE":
            await performSale({
              product_id: currentProduct.id,
              responsible: responsible,
              quantity_sold: quantity,
              sale_price: Number(form.querySelector("#inputTransPrice").value)
            }); 
            break;

          case "LOSS":
            await performLoss({
              product_id: currentProduct.id,
              responsible: responsible,
              quantity_lost: quantity,
              description: form.querySelector("#inputTransReason").value
            }); 
            break;
        }
        
        // --- ÉXITO ---

        // =========================================================
        // NUEVO: ACTUALIZAR PRODUCTO (REFRESCA LA CANTIDAD)
        // =========================================================
        const updatedProduct = await getProduct(currentProduct.id);
        setCurrentProduct(updatedProduct); 
        // =========================================================

        // 2. Refrescar la lista lateral
        // renderTransactionList(type);

        // 3. Feedback y limpieza
        alert("Transaction Saved Successfully!");
        form.reset(); 
        
        // 4. Restaurar valores por defecto tras reset
        form.querySelector("#inputTransProduct").value = updatedProduct.name; // Usamos el nombre actualizado
        form.querySelector("#inputTime").value = new Date().toLocaleTimeString();
        
      } catch (error) {
        console.error(error);
        alert("Error saving transaction. Check console.");
      }
    });

    // 2. Clear / Reset
    clearBtn.addEventListener("click", (e) => {
      // Importante: Esto nos saca del modo lectura usando el estado
      setCurrentTransaction(null);
    });

    transactionDiv.appendChild(node);

  } catch (err) {
    console.error("Critical Error in renderTransactionForm:", err);
  }
}

// --- PEGAR EN forms.js (puede ser antes de renderTransactionForm) ---

async function renderTransactionList(type) {
  const listContainer = document.querySelector("#transactionResults");
  const product = getCurrentProduct();

  listContainer.innerHTML = ""; // Limpiar lista

  if (!product || !type) return;

  try {
    let transactions = [];

    // 1. Decidir qué endpoint llamar
    switch (type) {
      case "STOCK_IN":
        transactions = await retrieveStockIn(product.id);
        break;
      case "SALE":
        transactions = await retrieveSale(product.id);
        break;
      case "LOSS":
        transactions = await retrieveLoss(product.id);
        break;
    }

    // 2. Renderizar lista simple (Lista de botones)
    if (transactions.length === 0) {
      listContainer.innerHTML = '<div class="p-2 text-muted">No records found</div>';
      return;
    }

    transactions.forEach(tx => {
      // Crear elemento visual simple
      const item = document.createElement("button");
      item.className = "list-group-item list-group-item-action bg-dark text-light border-secondary mb-1 p-2";
      
      // Texto resumen: Fecha - Cantidad
      const dateStr = new Date(tx.timestamp).toLocaleString();
      // Detectamos qué propiedad de cantidad usar según el objeto recibido
      const qty = tx.quantity_received || tx.quantity_sold || tx.quantity_lost || 0;
      
      item.innerHTML = `
        <div class="d-flex justify-content-between">
          <small>${dateStr}</small>
          <strong>Qty: ${qty}</strong>
        </div>
      `;

      // 3. Al click, seleccionamos esta transacción específica
      item.addEventListener("click", () => {
        setCurrentTransaction(tx);
      });

      listContainer.appendChild(item);
    });

  } catch (err) {
    console.error("Error loading list:", err);
    listContainer.innerHTML = '<div class="text-danger p-2">Error loading list</div>';
  }
}

// ============================================================
// SUBSCRIPCIONES (LÓGICA DE CASCADA)
// ============================================================

// 1. NIVEL SUPERIOR: PRODUCTO (El Jefe)
subscribeToProduct(product => {
  // A. UI Básica
  const selectedSpan = document.querySelector("#selectedProduct");
  selectedSpan.textContent = product ? `Selected product: ${product.name}` : "No selected product";
  
  renderTransactionButtons(product); // Habilita/Deshabilita botones
  renderCrudForm(product);           // Llena el form del CRUD

  // B. CASCADA DE ACTUALIZACIÓN
  if (!product) {
    // CASO: Producto Null -> Matamos todo hacia abajo.
    // Al poner el Tipo en null, su propia suscripción (Nivel 2) se encargará de limpiar el resto.
    setCurrentTransactionType(null); 
  } else {
    // CASO: Cambio de Producto -> Mantenemos el Tipo, pero refrescamos los datos.
    const currentType = getCurrentTransactionType();

    if (currentType) {
      // 1. Matar la transacción específica (Nivel 3).
      // No tiene sentido ver una venta del Producto A si ahora estamos en el Producto B.
      setCurrentTransaction(null); 

      // 2. Recargar la lista (historial) para el NUEVO producto.
      renderTransactionList(currentType);

      // 3. Recargar el formulario de creación.
      // Esto es crucial para que el input "Product" (readonly) muestre el nombre nuevo.
      renderTransactionForm(currentType, null);
    }
  }
});

// 2. NIVEL MEDIO: TIPO DE TRANSACCIÓN
subscribeToTransactionType(type => {
  // A. Limpieza descendente (Nivel 3)
  // Siempre que cambiamos de tipo (o si el tipo se va a null), 
  // debemos soltar cualquier transacción específica seleccionada.
  setCurrentTransaction(null);

  // B. Feedback Visual (Botones)
  const transactionButtons = document.querySelectorAll(".transactionBtn");
  transactionButtons.forEach(button => {
    if (button.dataset.id === type){
      button.classList.add('btn-secondary');
      button.classList.remove("btn-dark");
    } else {
      button.classList.add("btn-dark");
      button.classList.remove("btn-secondary");
    }
  });

  // C. Renderizado de Contenido
  if (type) {
    // Si hay tipo, mostramos lista y formulario de creación
    renderTransactionList(type);
    renderTransactionForm(type, null);
  } else {
    // Si es null (porque borramos producto), limpiamos la UI de transacciones
    document.querySelector("#transactionResults").innerHTML = "";
    document.querySelector("#transactionDiv").innerHTML = "";
  }
});

// 3. NIVEL BAJO: TRANSACCIÓN ESPECÍFICA (Detalle)
subscribeToTransaction(transaction => {
  // Solo reaccionamos si hay un tipo seleccionado (seguridad)
  const currentType = getCurrentTransactionType();
  if (currentType) {
    // Renderizamos el formulario. 
    // Si 'transaction' es null, renderTransactionForm se pone en modo "Crear".
    // Si 'transaction' tiene datos, se pone en modo "Lectura".
    renderTransactionForm(currentType, transaction);
  }
});