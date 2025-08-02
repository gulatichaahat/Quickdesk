const token = localStorage.getItem("token");
if (!token) {
  alert("Please login to continue.");
  window.location.href = "login.html";
}

const ticketsList = document.getElementById("ticketsList");
const filter = document.getElementById("statusFilter");

filter.addEventListener("change", loadTickets);

async function loadTickets() {
  const status = filter.value;
  const url = new URL("http://localhost:5000/api/tickets/my");
  if (status) url.searchParams.append("status", status);

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  ticketsList.innerHTML = "";

  if (!res.ok) {
    return (ticketsList.innerHTML = "<p>Failed to load tickets.</p>");
  }

  if (data.length === 0) {
    return (ticketsList.innerHTML = "<p>No tickets found.</p>");
  }

  data.forEach((ticket) => {
    const card = document.createElement("div");
    card.className = "ticket-card";
    card.innerHTML = `
      <h3>${ticket.subject}</h3>
      <p>Status: <strong>${ticket.status}</strong></p>
      <p>Category: ${ticket.category?.name || 'N/A'}</p>
      <p>Updated: ${new Date(ticket.updatedAt).toLocaleString()}</p>
      <a href="ticket-detail.html?id=${ticket._id}">View Details</a>
    `;
    ticketsList.appendChild(card);
  });
}

loadTickets();
