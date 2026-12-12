/**
 * ECTAS Saneamento - Script Principal
 * Funcionalidades: Menu mobile, scroll suave, validação de formulário,
 * animações de entrada e rastreamento de eventos (Google Ads).
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================
    // 1. MENU MOBILE TOGGLE
    // =========================================
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Fechar menu ao clicar em um link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
    
    // =========================================
    // 2. SCROLL SUAVE PARA ÂNCORAS
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =========================================
    // 3. HEADER SHRINK / SHADOW NO SCROLL
    // =========================================
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    // =========================================
    // 4. VALIDAÇÃO E ENVIO DO FORMULÁRIO
    // =========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Coletar dados
            const formData = {
                nome: document.getElementById('nome').value.trim(),
                email: document.getElementById('email').value.trim(),
                telefone: document.getElementById('telefone').value.trim(),
                mensagem: document.getElementById('mensagem').value.trim()
            };
            
            // Validação básica
            if (!formData.nome || !formData.email) {
                alert('Por favor, preencha os campos obrigatórios (Nome e E-mail).');
                return;
            }
            
            // Validação de e-mail simples
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Por favor, insira um e-mail válido.');
                return;
            }
            
            // Feedback visual (simulação de envio)
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;
            
            // Simular requisição (aqui você conectaria com seu backend/API)
            setTimeout(function() {
                // Rastreamento de conversão Google Ads (exemplo)
                // if (typeof gtag !== 'undefined') {
                //     gtag('event', 'conversion', {'send_to': 'AW-XXXXXXXXX/YYYYYYYYY'});
                // }
                
                alert('Mensagem enviada com sucesso! A equipe ECTAS entrará em contato em breve.');
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                
                // Log para debug (remover em produção)
                console.log('Dados do formulário:', formData);
            }, 1500);
        });
    }
    
    // =========================================
    // 5. ANIMAÇÃO DE ENTRADA (INTERSECTION OBSERVER)
    // =========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Aplicar animação aos cards e blocos
    const animatedElements = document.querySelectorAll(
        '.card, .feature-item, .tech-feature, .sobre-info-card, .stat-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // =========================================
    // 6. RASTREAMENTO DE CLIQUES EM CTAs (GOOGLE ADS)
    // =========================================
    // Função para rastrear cliques em botões de contato/orçamento
    const ctaButtons = document.querySelectorAll('.btn-primary, .card-link');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const btnText = this.textContent.trim();
            
            // Exemplo de envio de evento para Google Analytics/Ads
            // if (typeof gtag !== 'undefined') {
            //     gtag('event', 'generate_lead', {
            //         'event_category': 'engagement',
            //         'event_label': btnText
            //     });
            // }
            
            console.log('CTA clicado:', btnText);
        });
    });
    
    // =========================================
    // 7. ANO ATUAL NO FOOTER (DINÂMICO)
    // =========================================
    const footerCopy = document.querySelector('.footer-copy p');
    if (footerCopy) {
        const currentYear = new Date().getFullYear();
        footerCopy.innerHTML = footerCopy.innerHTML.replace('2026', currentYear);
    }
    
});
