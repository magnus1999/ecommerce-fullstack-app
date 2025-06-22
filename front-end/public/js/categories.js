function deleteBrand(id) {
    if (confirm("Are you sure you want to delete this category?")) {
        fetch(`/categories/delete/${id}`, { method: 'POST' })
            .then(res => window.location.reload());
    }
}


function restoreBrand(id) {
    if (confirm("Are you sure you want to restore this category?")) {
        fetch(`/categories/restore/${id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }).then(res => window.location.reload());
    }
}


function addBrand() {
    const form = document.getElementById('addBrandForm');
    const formData = new FormData(form);

        const data = {
            Name: formData.get('Name'),
            IsDeleted: false
        };

    fetch('/categories/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => {
        if (res.ok) {
            window.location.reload();
        } else {
            alert("Failed to add category.");
        }
    });
}