function isAuthorized() {
    try {
        const hasUser = Boolean(JSON.parse(localStorage.getItem("gavel_user")));
        const hasSession = sessionStorage.getItem("gavel_session_active") === "1";
        return hasUser && hasSession;
    } catch (error) {
        return false;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const auth = isAuthorized();

    document.querySelectorAll(".js-auth-only").forEach((el) => {
        el.style.display = auth ? "" : "none";
    });

    document.querySelectorAll(".js-guest-only").forEach((el) => {
        el.style.display = auth ? "none" : "";
    });

    if (!auth && document.body.dataset.requiresAuth === "true") {
        window.location.href = "login.html";
    }
});
