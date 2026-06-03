const productList = document.querySelector('#products');
const addProductForm = document.querySelector('#add-product-form');
const updateProductForm = document.querySelector('#update-product-form');
const updateProductId = document.querySelector('#update-id');
const updateProductName = document.querySelector('#update-name');
const updateProductPrice = document.querySelector('#update-price');
const cancelUpdateBtn = document.querySelector('#cancel-update');

// Defina aqui a URL base do seu servidor
const API_URL = 'http://3.86.53.80:3000/products'; 

// 1. BUSCAR PRODUTOS (READ)
async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    const products = await response.json();

    // Limpa a lista antes de renderizar
    productList.innerHTML = '';

    products.forEach(product => {
      const li = document.createElement('li');
      // Adicionando uma quebra de linha visual nos itens da lista
      li.style.display = "block"; 
      li.innerHTML = `<strong>${product.name}</strong> - $${product.price} `;

      // Botão Deletar
      const deleteButton = document.createElement('button');
      deleteButton.innerHTML = 'Delete';
      deleteButton.style.backgroundColor = '#f44336'; // Vermelho para deletar
      deleteButton.addEventListener('click', async () => {
        if(confirm(`Deseja mesmo deletar ${product.name}?`)) {
            await deleteProduct(product.id);
            await fetchProducts();
        }
      });
      li.appendChild(deleteButton);

      // Botão Editar/Update
      const updateButton = document.createElement('button');
      updateButton.innerHTML = 'Update';
      updateButton.style.backgroundColor = '#2196F3'; // Azul para editar
      updateButton.addEventListener('click', () => {
        // Mostra o formulário de update e preenche os campos
        updateProductForm.style.display = 'block';
        updateProductId.value = product.id;
        updateProductName.value = product.name;
        updateProductPrice.value = product.price;
        
        // Rola a página até o formulário de edição
        updateProductForm.scrollIntoView({ behavior: 'smooth' });
      });
      li.appendChild(updateButton);

      productList.appendChild(li);
    });
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
  }
}

// 2. ENVIAR NOVO PRODUTO (CREATE)
addProductForm.addEventListener('submit', async event => {
  event.preventDefault();
  const name = addProductForm.elements['name'].value;
  const price = addProductForm.elements['price'].value;
  
  await addProduct(name, price);
  addProductForm.reset();
  await fetchProducts();
});

async function addProduct(name, price) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price })
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao adicionar produto:", error);
  }
}

// 3. ATUALIZAR PRODUTO EXISTENTE (UPDATE)
updateProductForm.addEventListener('submit', async event => {
  event.preventDefault();
  const id = updateProductId.value;
  const name = updateProductName.value;
  const price = updateProductPrice.value;

  await updateProduct(id, name, price);
  
  // Esconde o formulário e limpa
  updateProductForm.reset();
  updateProductForm.style.display = 'none';
  
  await fetchProducts();
});

async function updateProduct(id, name, price) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price })
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao atualizar produto:", error);
  }
}

// 4. DELETAR PRODUTO (DELETE)
async function deleteProduct(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
    });
    return await response.json();
  } catch (error) {
    console.error("Erro ao deletar produto:", error);
  }
}

// Botão para cancelar a edição caso o usuário desista
cancelUpdateBtn.addEventListener('click', () => {
    updateProductForm.reset();
    updateProductForm.style.display = 'none';
});

// Executa ao carregar a página
fetchProducts();
