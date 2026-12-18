document.getElementById("contactForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const assunto = document.getElementById("assunto").value;
    const mensagem = document.getElementById("mensagem").value;

    const destino = "SEUEMAIL@EMAIL.COM";

    const corpo =
    `Nome: ${nome}\n\n${mensagem}`;

    const link = `mailto:${destino}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;

    window.location.href = link;
});