
// SCROLL

const links = document.querySelectorAll('#nav-bar a');

links.forEach(link => {
    link.addEventListener('click', function(e) {
        const destino = this.getAttribute('href');
        
        if (destino.startsWith('#')) {
            e.preventDefault();
            
            const secao = document.querySelector(destino);
            
            if (secao) {
                const alturaMenu = document.querySelector('#nav-bar').offsetHeight;
                const posicao = secao.getBoundingClientRect().top + window.pageYOffset - alturaMenu;
                
                window.scrollTo({
                    top: posicao,
                    behavior: 'smooth'
                });
            }
        }
    });
});


const secoes = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function() {
    let atual = '';
    const alturaMenu = document.querySelector('#nav-bar').offsetHeight;
    
    secoes.forEach(secao => {
        const topo = secao.offsetTop - alturaMenu - 50;
        if (window.pageYOffset >= topo) {
            atual = secao.getAttribute('id');
        }
    });
    
    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + atual) {
            link.classList.add('active');
        }
    });
});

console.log('CV - Bem-vindo(a)!');