document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm") as HTMLFormElement;
  const message = document.getElementById("message") as HTMLDivElement;

  if (!form) {
    console.error("Login form not found");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    debugger
    const email = (document.getElementById("email") as HTMLInputElement).value;
    const password = (document.getElementById("password") as HTMLInputElement).value;

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
 
      if (response.ok && data.token) {
        message.style.color = "green";
        message.innerText = "Login successful!";
      localStorage.setItem("name", data.user.name);
      localStorage.setItem("token", data.token);
      localStorage.setItem("id", data.user.id);

      window.location.href = "welcome.html";
      } else {
        message.style.color = "red";
        message.innerText = data.message || "Login failed!";
      }
    } catch (error) {
      message.style.color = "red";
      message.innerText = "An error occurred!";
      console.error(error);
    }
  });
});
