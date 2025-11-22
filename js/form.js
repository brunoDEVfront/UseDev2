const form = document.getElementById("formCadastro");
const msg = document.getElementById("successMessage");
const btn = document.querySelector(".btn-submit");
const themeToggle = document.getElementById("themeToggle");

// Dark/Light Mode
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
});

// Função para mostrar mensagem de sucesso
function showSuccess(){
    msg.classList.add("show");
    btn.style.boxShadow = "0 0 20px #00ffaa";

    setTimeout(() => {
        msg.style.animation = "fadeOut 0.4s forwards";
        btn.style.boxShadow = "none";
        setTimeout(() => {
            msg.classList.remove("show");
            msg.style.animation = "";
        }, 400);
    }, 3000);
}

// Função para salvar contas
function saveAccount(name, email, password){
    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    accounts.push({name, email, password});
    localStorage.setItem("accounts", JSON.stringify(accounts));
}

// Validação e envio
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const [name, email, password] = form.querySelectorAll("input");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name.value.length < 3){
        alert("Nome muito curto!");
        return;
    }
    if(!emailRegex.test(email.value)){
        alert("E-mail inválido!");
        return;
    }
    if(password.value.length < 6){
        alert("Senha precisa ter no mínimo 6 caracteres!");
        return;
    }

    saveAccount(name.value, email.value, password.value);
    showSuccess();
    form.reset();
});
