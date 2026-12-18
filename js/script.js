const formContato = document.getElementById("formContato");
const feedback = document.getElementById("feedbackContato");

formContato.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Validador para verificar se o campo nome está vazio
    if (nome === "" || mensagem === ""){
        feedback.textContent = "Ivalido a algum campo em braco.";
        feedback.style.color = "red";
        return; // Agora está dentro das chaves
    }
    
    // Formata telefone e mensagem para o WhatsApp
    const telefone = "5534984206764"; 
    const textoFormatado = `Olá!`;
    
   
    const urlWhatsapp = `https://api.Whatsapp.com/send/?phone=${telefone}&$text=${encodeURIComponent(textoFormatado)}`;

    feedback.textContent = "Redirecionando para o WhatsApp...";
    feedback.style.color = "green";

    window.open(urlWhatsapp, "_blank");
    formContato.reset();
});
