// Đăng nhập
document.getElementById("login-btn").onclick = () => {
    const answer = document.getElementById("admin-answer").value.trim();
    if (answer === "2462008") {
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("menu-screen").classList.remove("hidden");
    } else {
        document.getElementById("error-msg").innerText = "Sai rồi, thử lại!";
    }
};

// Hiển thị phần menu
function showSection(id) {
    document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

// Mở Free Fire
function openFF() {
    window.location.href = "freefire://";
}