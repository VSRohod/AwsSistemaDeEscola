const CREDENCIAIS_PROFESSOR = {
    email : "victor@gmail.com",
    senha : "senai"
}

const CREDENCIAIS_ALUNO = {
    email : "roberto@gmail.com",
    senha : "123"
}

document.getElementById("loginForm").addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const erro = document.getElementById("erro");

    if(email === CREDENCIAIS_PROFESSOR.email && senha === CREDENCIAIS_PROFESSOR.senha){
        alert(`SEJA BEM VINDO(A) PROFESSOR(A)!`);
        window.location.href = "../pages/professor.html"
    }else if(email === CREDENCIAIS_ALUNO.email && senha === CREDENCIAIS_ALUNO.senha){
        alert(`SEJA BEM VINDO(A) ALUNO(A)!`);
        window.location.href = "../pages/aluno.html"
    }else{
        erro.style.display = "block";
    }
});