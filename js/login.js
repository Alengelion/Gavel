document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value.trim();

        if (!email || !password) return;

        const nick = email.split("@")[0] || "user";
        const userData = {
            type: "person",
            email,
            nickname: nick,
            firstName: nick,
            lastName: "",
            city: "Москва",
            isMedia: false
        };

        localStorage.setItem("gavel_user", JSON.stringify(userData));
        sessionStorage.setItem("gavel_session_active", "1");
        window.location.href = "feed.html";
    });
});
