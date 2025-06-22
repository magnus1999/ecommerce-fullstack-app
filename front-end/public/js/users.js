function addUser() {
  const form = document.getElementById('addUserForm');
  const formData = new FormData(form);

    const data = {
    firstname: formData.get('FirstName'),
    lastname: formData.get('LastName'),
    username: formData.get('Username'),
    email: formData.get('Email'),
    password: formData.get('Password'),
    address: formData.get('Address'),
    phone: formData.get('PhoneNumber'),
};

fetch('/users/add', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})
  .then(async res => {
    if (!res.ok) {
      const err = await res.json();
      alert("Failed to add user: " + (err.message || err.error || res.statusText));
    } else {
      window.location.reload();
    }
  })
  .catch(err => alert("Network error: " + err.message));
}

function updateUser(email) {
  const firstname = prompt("Enter new first name:");
  const lastname = prompt("Enter new last name:");
  const address = prompt("Enter new address:");
  const phone = prompt("Enter new phone number:");

    const phoneRegex = /^[0-9+ \-]{7,20}$/;
  if (!phoneRegex.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  const data = { firstname, lastname, address, phone };

  fetch(`users/${email}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
    .then(async res => {
      if (!res.ok) {
        const err = await res.json();
        alert("Failed to update: " + (err.message || err.error));
      } else {
        window.location.reload();
      }
    })
    .catch(err => alert("Network error: " + err.message));
}

function deleteUser(email) {
  if (confirm("Are you sure you want to delete this user?")) {
    fetch(`users/${email}`, {
    method: 'DELETE'
    })
      .then(async res => {
        if (!res.ok) {
          const err = await res.json();
          alert("Failed to delete: " + (err.message || err.error));
        } else {
          window.location.reload();
        }
      })
      .catch(err => alert("Network error: " + err.message));
  }
}

function validateUserForm() {
  const form = document.getElementById('addUserForm');
  const firstname = form.FirstName.value.trim();
  const lastname = form.LastName.value.trim();
  const username = form.Username.value.trim();
  const email = form.Email.value.trim();
  const address = form.Address.value.trim();
  const phone = form.PhoneNumber.value.trim();
  const password = form.Password.value;

  if (!firstname || !lastname || !username || !email || !address || !phone || !password) {
    alert("Please fill in all required fields.");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  const phoneRegex = /^[0-9+ -]{7,20}$/;
  if (phone && !phoneRegex.test(phone)) {
    alert("Please enter a valid phone number.");
    return false;
  }

  return true;
}