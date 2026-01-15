const dataInicio = new Date(2025, 8, 28);
            function atualizarContador() {
            const agora = new Date();
            const diferenca = agora - dataInicio;

            const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

            document.getElementById("contador").innerText =`${dias} dias criando memórias juntos ❤️`;
            }
            atualizarContador();

const usuarioCorreto = "Brendao";
const senhaCorreta = "2022";

const botao = document.getElementById("btnLogin");
const loginArea = document.getElementById("login-area");
const areaSecreta = document.getElementById("area-secreta");

botao.addEventListener("click", () => {
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario === usuarioCorreto && senha === senhaCorreta) {

        // anima o login sumindo
        loginArea.classList.add("sumir");

        // depois de meio segundo, esconde de vez e mostra a área secreta
        setTimeout(() => {
            loginArea.style.display = "none";
            areaSecreta.classList.add("ativo");
        }, 500);

    } else {
        document.getElementById("mensagem").innerText =
            "Usuário ou senha incorretos, presta atenção cearense.";
    }
});

//audio...

const audio = document.getElementById("audio")
const playPause = document.getElementById("playPause")
const progress = document.getElementById("progress")

//play / pause

playPause.addEventListener("click", () => {
    if (audio.paused){
        audio.play();
        playPause.textContent = "⏸";
    }
    else{
        audio.pause();
        playPause.textContent = "▶";
    }
});

//Atualizar a barra conforme a musica toca

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
});

//Clicar na barra e mudar o time da musica rsrs

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});