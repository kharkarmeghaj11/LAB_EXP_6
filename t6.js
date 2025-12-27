document.getElementById("greetingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const mood = document.getElementById("mood").value;
  const messageDiv = document.getElementById("message");

  // Get current hour
  const hour = new Date().getHours();
  let timeGreeting;

  if (hour < 12) {
    timeGreeting = "Good Morning";
  } else if (hour < 18) {
    timeGreeting = "Good Afternoon";
  } else {
    timeGreeting = "Good Evening";
  }

  // Dynamic message
  const message = `${timeGreeting}, ${name}! You seem ${mood} today.`;

  // Update DOM
  messageDiv.textContent = message;
  messageDiv.classList.remove("hidden");
  messageDiv.classList.add("show");
});