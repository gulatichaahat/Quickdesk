const token = localStorage.getItem("token");
if (!token) {
  alert("Please login to continue.");
  window.location.href = "login.html";
}

const tbody = document.getElementById("userTableBody");

async function loadUsers() {
  const res = await fetch("http://localhost:5000/api/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const users = await res.json();
  tbody.innerHTML = "";}

  users.forEach((user) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>
        <select onchange="updateRole('${user._id}', this.value)">
          <option value="user" ${user.role === "user" ? "selected" : ""}>User</option>
          <option value="agent" ${user.role === "agent" ? "selected" : ""}>Agent</option>
          <option value="admin" ${user.role === "admin" ? "selected" : ""}>Admin</option>
        </select>
      </td>
    `;

    tbody.appendChild
  });
