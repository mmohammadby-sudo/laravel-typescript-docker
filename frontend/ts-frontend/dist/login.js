var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const message = document.getElementById("message");
    if (!form) {
        console.error("Login form not found");
        return;
    }
    form.addEventListener("submit", (e) => __awaiter(void 0, void 0, void 0, function* () {
        e.preventDefault();
        debugger;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        try {
            const response = yield fetch("http://127.0.0.1:8000/api/login", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });
            const data = yield response.json();
            if (response.ok && data.token) {
                message.style.color = "green";
                message.innerText = "Login successful!";
                localStorage.setItem("name", data.user.name);
                localStorage.setItem("token", data.token);
                localStorage.setItem("id", data.user.id);
                window.location.href = "welcome.html";
            }
            else {
                message.style.color = "red";
                message.innerText = data.message || "Login failed!";
            }
        }
        catch (error) {
            message.style.color = "red";
            message.innerText = "An error occurred!";
            console.error(error);
        }
    }));
});
export {};
//# sourceMappingURL=login.js.map