document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("helloBtn").addEventListener("click", function () {
  document.getElementById("helloMsg").textContent = "Hello from PromptWars. The build starts 9 December 2026.";
});
