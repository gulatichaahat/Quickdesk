const token = localStorage.getItem("token");
if (!token) {
  alert("Please login to continue.");
  window.location.href = "login.html";
}

const list = document.getElementById("categoryList");
const form = document.getElementById("categoryForm");
const input = document.getElementById("categoryName");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const res = await fetch("http://localhost:5000/api/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name: input.value }),
  });

  if (res.ok) {
    input.value = "";
    loadCategories();
  } else {
    alert("Error adding category");
  }
});

async function loadCategories() {
  const res = await fetch("http://localhost:5000/api/categories", {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();
  list.innerHTML = "";

  data.forEach((cat) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${cat.name}
      <button onclick="deleteCategory('${cat._id}')">❌</button>
    `;
    list.appendChild(li);
  });
}

async function deleteCategory(id) {
  if (!confirm("Are you sure?")) return;

  const res = await fetch(`http://localhost:5000/api/categories/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.ok) {
    loadCategories();
  } else {
    alert("Error deleting category");
  }
}

loadCategories();
