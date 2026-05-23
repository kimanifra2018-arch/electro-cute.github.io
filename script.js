document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("quoteForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const details = document.getElementById("details").value.trim();
    const bestTime = document.getElementById("bestTime").value.trim();

    if (!name || !email || !phone) {
      alert("Please provide your name, email and phone.");
      return;
    }

    const subject = encodeURIComponent(
      "Quotation request - Electro Cute Installs",
    );
    let body = "";
    body += "Name: " + name + "\n";
    body += "Email: " + email + "\n";
    body += "Phone: " + phone + "\n";
    body += "Service: " + service + "\n";
    if (bestTime) body += "Preferred contact time: " + bestTime + "\n";
    if (details) body += "\nProject details:\n" + details + "\n";

    const mailto =
      "mailto:info@electro-cute.com" +
      "?subject=" +
      subject +
      "&body=" +
      encodeURIComponent(body);
    window.location.href = mailto;
  });
});
