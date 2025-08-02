const token = localStorage.getItem('token');
if (!token) {
  alert("Please log in to continue.");
  window.location.href = 'login.html';
}

// Fetch categories from backend
async function loadCategories() {
  const res = await fetch("http://localhost:5000/api/categories", {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });
  const categories = await res.json();
  const select = document.getElementById("category");
  select.innerHTML = '<option value="">Select Category</option>';
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat._id;
    option.textContent = cat.name;
    select.appendChild(option);
  });
}
loadCategories();

document.getElementById("ticketForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("subject", document.getElementById("subject").value);
  formData.append("description", document.getElementById("description").value);
  formData.append("category", document.getElementById("category").value);
  const file = document.getElementById("attachment").files[0];
  if (file) formData.append("attachment", file);

  const res = await fetch("http://localhost:5000/api/tickets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData
  });

  const data = await res.json();

  if (res.ok) {
    alert("Ticket submitted successfully!");
    window.location.href = "index.html";
  } else {
    alert(data.message || "Failed to submit ticket.");
  }
});
function sendTicketEmail(subject, message) {
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    subject: subject,
    message: message,
  })
  .then(() => {
    console.log("Email sent successfully.");
  }, (error) => {
    console.error("Email failed:", error);
  });
}
sendTicketEmail("New Ticket Created", `Subject: ${ticketSubject}\n\nMessage: ${ticketDescription}`);
