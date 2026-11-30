commit1 for the HTML to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Controle do Menu Mobile (Hambúrguer)
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fecha o menu mobile ao clicar em qualquer link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Ação dos botões de Login e Cadastro
    const btnLogin = document.getElementById('btn-login');
    const btnCadastro = document.getElementById('btn-cadastro');

    btnLogin.addEventListener('click', () => {
        alert('Abrindo tela de Login do Rebannho...');
        // Futuramente: window.location.href = 'login.html';
    });

btnCadastro.addEventListener('click', () => {
    window.open('https://wa.me/5554996623732', '_blank');
});
    // btão para pedir urçamento via WhatsApp;

    // 3. Seleção de Planos
    const botoesPlano = document.querySelectorAll('.btn-plano');

    botoesPlano.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            const planoEscolhido = evento.target.getAttribute('data-plano');
            alert(`Você selecionou o plano: ${planoEscolhido}. Vamos configurar sua conta!`);
        });
    });

});