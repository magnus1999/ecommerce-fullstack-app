function updateProduct(id) {
    const name = prompt("Enter new name (leave blank to keep current):");
    const description = prompt("Enter new description (leave blank to keep current):");
    const price = prompt("Enter new price:");
    const quantity = prompt("Enter new quantity:");
    const brand = prompt("Enter new brand:");
    const category = prompt("Enter new category:");

        const updatedFields = {};
        if (name) updatedFields.Name = name;
        if (description) updatedFields.Description = description;
        if (quantity) updatedFields.Quantity = parseInt(quantity);
        if (price) updatedFields.Price = price;
        if (brand) updatedFields.Brand = brand;
        if (category) updatedFields.Category = category;

    fetch(`/products/update/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields)
    }).then(res => window.location.reload());
}

function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        fetch(`/products/delete/${id}`, { method: 'POST' })
            .then(res => window.location.reload());
    }
}

function restoreProduct(id) {
    if (confirm("Are you sure you want to restore this product?")) {
        fetch(`/products/restore/${id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }).then(res => window.location.reload());
    }
}

function addProduct() {
    const form = document.getElementById('addProductForm');
    const formData = new FormData(form);

        const data = {
            Name: formData.get('Name'),
            Description: formData.get('Description'),
            ImgUrl: formData.get('ImgUrl'),
            Price: parseFloat(formData.get('Price')),
            Quantity: parseInt(formData.get('Quantity')),
            DateAdded: new Date().toISOString(),
            BrandId: parseInt(formData.get('BrandId')),
            CategoryId: parseInt(formData.get('CategoryId')),
            IsDeleted: false
        };

    fetch('/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (res.ok) {
            window.location.reload();
        } else {
            alert("Failed to add product.");
        }
    });
}

// I knew what I wanted but not how to get there, so I asked ChatGPT for help.
document.getElementById('searchInput').addEventListener('input', async function () {
  const term = this.value.trim();

  try {
    const res = await fetch('/products/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ term })
    });

    const data = await res.json();
    const products = Array.isArray(data.result) ? data.result : [data.result];
    renderProducts(products);

  } catch (err) {
    console.error("Search error:", err);
  }
});

function renderProducts(products) {
  const tableBody = document.getElementById('productTableBody');
  tableBody.innerHTML = '';

  products.forEach(product => {
    const row = `
      <tr>
        <td>${product.id}</td>
        <td>${product.Name}</td>
        <td>${product.Price}</td>
        <td>${product.brandName || ''}</td>
        <td>${product.categoryName || ''}</td>
        <td>
          <span class="badge ${product.IsDeleted ? 'bg-danger' : 'bg-success'}">
            ${product.IsDeleted ? 'Yes' : 'No'}
          </span>
        </td>
        <td>
          ${product.IsDeleted
            ? `<button class="btn btn-success btn-sm" onclick="restoreProduct('${product.id}')">Restore</button>`
            : `<button class="btn btn-warning btn-sm" onclick="updateProduct('${product.id}')">Update</button>
               <button class="btn btn-danger btn-sm" onclick="deleteProduct('${product.id}')">Delete</button>`
          }
        </td>
      </tr>
    `;
    tableBody.insertAdjacentHTML('beforeend', row);
  });
}

  const addForm = document.getElementById("addProductForm");
  if (addForm) {
    addForm.addEventListener("submit", function (event) {
      event.preventDefault();
      addProduct();
    });
  }