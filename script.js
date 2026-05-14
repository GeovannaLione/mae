document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const hero = document.getElementById('hero');
    const letterSection = document.getElementById('letter-section');

    startBtn.addEventListener('click', () => {
        // Suaviza a saída da tela inicial
        hero.style.transition = 'opacity 1s ease';
        hero.style.opacity = '0';

        setTimeout(() => {
            hero.classList.add('hidden');
            letterSection.classList.remove('hidden');
            
            // Força um reflow para a animação de entrada funcionar
            void letterSection.offsetWidth;
            
            letterSection.classList.add('reveal');
            
            // Scroll suave para o topo (caso necessário)
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1000);
    });
});
