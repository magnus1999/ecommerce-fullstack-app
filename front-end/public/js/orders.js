function updateOrderStatus(id, statusId) {
  fetch(`/orders/update/${id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ statusId })
  }).then(res => {
    if (res.ok) window.location.reload();
    else alert("Failed to update status.");
  });
}