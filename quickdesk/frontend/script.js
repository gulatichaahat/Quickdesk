document.getElementById("app").innerHTML = `
  <p>This is where your dashboard, login form, and ticket system will go.</p>
  <p>We'll build it step by step.</p>
`;
function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}
