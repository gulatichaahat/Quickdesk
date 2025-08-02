const token = localStorage.getItem("token");
if (!token) {
  alert("Please login to continue.");
  window.location.href = "login.html";
}

const ticketId = new URLSearchParams(window.location.search).get("id");
const ticketInfo = document.getElementById("ticketInfo");
const statusSelect = document.getElementById("statusSelect");
const conversation = document.getElementById("conversation");
const replyForm = document.getElementById("replyForm");
const replyText = document.getElementById("replyText");

async function fetchTicket() {
  const res = await fetch(`http://localhost:5000/api/tickets/${ticketId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const ticket = await res.json();

  ticketInfo.innerHTML = `
    <p><strong>Subject:</strong> ${ticket.subject}</p>
    <p><strong>Description:</strong> ${ticket.description}</p>
    <p><strong>Category:</strong> ${ticket.category?.name || 'N/A'}</p>
    <p><strong>Status:</strong> ${ticket.status}</p>
  `;

  statusSelect.value = ticket.status;

  conversation.innerHTML = ticket.comments
    .map(
      (c) =>
        `<li><strong>${c.author.name}:</strong> ${c.message} <br/><small>${new Date(
          c.createdAt
        ).toLocaleString()}</small></li>`
    )
    .join("");
}

async function updateStatus() {
  const res = await fetch(
    `http://localhost:5000/api/tickets/${ticketId}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: statusSelect.value }),
    }
  );

  if (res.ok) {
    alert("Status updated!");
    fetchTicket();
  } else {
    alert("Error updating status.");
  }
}

replyForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const res = await fetch(
    `http://localhost:5000/api/tickets/${ticketId}/comment`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ message: replyText.value }),
    }
  );

  if (res.ok) {
    replyText.value = "";
    fetchTicket();
  } else {
    alert("Error posting reply.");
  }
});

fetchTicket();
