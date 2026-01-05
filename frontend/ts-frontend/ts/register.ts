document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("registerForm") as HTMLFormElement;
  const message = document.getElementById("registerMessage") as HTMLDivElement;

  if (!form) {
    console.error("Form not found");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    debugger;

    const name = (document.getElementById("name") as HTMLInputElement).value;
    const email = (document.getElementById("email") as HTMLInputElement).value;
    const password = (document.getElementById("password") as HTMLInputElement).value;

    console.log("REGISTER FUNCTION STARTED");

    const response = await fetch("http://127.0.0.1:8000/api/register", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    console.log("FETCH FINISHED");

    const data = await response.json();
    console.log(data);
  });

});
