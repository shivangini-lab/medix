function show(Class){
    // sabko hide karo
    document.querySelectorAll(".main-content > div").forEach(div => {
        div.classList.add("hidden");
    });

    // jo click hua usko show karo
    document.querySelector("." + Class).classList.remove("hidden");

    // 👉 profile ke liye dynamic data
    if(Class === "admin-profile"){
        let username = localStorage.getItem("user") || "Guest User";
        document.getElementById("user-name").innerText = username;
        document.getElementById("user-email").innerText = username + "@gmail.com";
    }
}
function setActive(element) {
    document.querySelectorAll(".sidebar div").forEach(el => {
        el.classList.remove("active");
    });
    element.classList.add("active");
}
show('dashboard');