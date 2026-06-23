// ============================================
// AGENDYBEE - INTERACCIONES DE LA LANDING PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // PANTALLA DE CARGA - OCULTAR DESPUÉS DE 2.5 SEGUNDOS
    // ============================================
    
    setTimeout(function() {
        const loadingScreen = document.getElementById('loading-screen');
        const mainContent = document.getElementById('main-content');
        
        if (loadingScreen && mainContent) {
            loadingScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            mainContent.classList.add('visible');
        }
    }, 3000); // 2.6 segundos para que termine la animación
    
    // ============================================
    // ACCORDION - DESPLEGABLE DE BENEFICIOS
    // ============================================
    
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            e.preventDefault();
            const accordionItem = this.parentElement;
            const isActive = accordionItem.classList.contains('active');
            
            if (isActive) {
                accordionItem.classList.remove('active');
                this.setAttribute('aria-expanded', 'false');
            } else {
                accordionItem.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });
    
    // ============================================
    // FUNCIÓN PARA MOSTRAR ALERTA
    // ============================================
    
    function mostrarMensaje(mensaje, tipo) {
        const alerta = document.createElement('div');
        alerta.textContent = mensaje;
        alerta.style.position = 'fixed';
        alerta.style.bottom = '20px';
        alerta.style.right = '20px';
        alerta.style.padding = '15px 25px';
        alerta.style.borderRadius = '10px';
        alerta.style.fontWeight = 'bold';
        alerta.style.zIndex = '9999';
        alerta.style.animation = 'fadeInOut 3s ease';
        
        if (tipo === 'exito') {
            alerta.style.backgroundColor = '#10b981';
            alerta.style.color = 'white';
        } else if (tipo === 'info') {
            alerta.style.backgroundColor = '#3b82f6';
            alerta.style.color = 'white';
        } else {
            alerta.style.backgroundColor = '#f59e0b';
            alerta.style.color = 'white';
        }
        
        document.body.appendChild(alerta);
        
        setTimeout(function() {
            alerta.remove();
        }, 3000);
    }
    
    // Agregar animación CSS para la alerta
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(100px); }
            15% { opacity: 1; transform: translateX(0); }
            85% { opacity: 1; transform: translateX(0); }
            100% { opacity: 0; transform: translateX(100px); }
        }
    `;
    document.head.appendChild(style);
    
    // ============================================
    // BOTONES
    // ============================================
    
    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) {
        btnLogin.addEventListener('click', function() {
            mostrarMensaje('🔐 Redirigiendo al inicio de sesión... (demo académica)', 'info');
        });
    }
    
    const btnRegistro = document.getElementById('btnRegistro');
    if (btnRegistro) {
        btnRegistro.addEventListener('click', function() {
            mostrarMensaje('📝 Abriendo formulario de registro... (demo académica)', 'exito');
        });
    }
    
    const btnComenzar = document.getElementById('btnComenzar');
    if (btnComenzar) {
        btnComenzar.addEventListener('click', function() {
            mostrarMensaje('🚀 ¡Bienvenido! Comienza tu prueba gratis de 14 días', 'exito');
        });
    }
    
    const btnVerFunciona = document.getElementById('btnVerFunciona');
    if (btnVerFunciona) {
        btnVerFunciona.addEventListener('click', function() {
            mostrarMensaje('🎥 Te mostraremos un video explicativo de AgendyBee', 'info');
            const seccionComoFunciona = document.querySelector('.como-funciona');
            if (seccionComoFunciona) {
                seccionComoFunciona.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
    
    const planBtns = document.querySelectorAll('.plan-btn');
    planBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            mostrarMensaje(`✨ Has seleccionado el plan ${plan}. Pronto recibirás más información.`, 'exito');
        });
    });
    
    const btnRegistroFinal = document.getElementById('btnRegistroFinal');
    if (btnRegistroFinal) {
        btnRegistroFinal.addEventListener('click', function() {
            mostrarMensaje('🎉 ¡Gracias por unirte a AgendyBee! Revisa tu correo para activar tu cuenta.', 'exito');
        });
    }
    
    const btnRegistroSolucion = document.getElementById('btnRegistroSolucion');
    if (btnRegistroSolucion) {
        btnRegistroSolucion.addEventListener('click', function() {
            mostrarMensaje('🎉 ¡Gracias por unirte a AgendyBee! Revisa tu correo para activar tu cuenta.', 'exito');
        });
    }
    
    const btnComenzarFuncion = document.getElementById('btnComenzarFuncion');
    if (btnComenzarFuncion) {
        btnComenzarFuncion.addEventListener('click', function() {
            mostrarMensaje('🚀 ¡Comienza ahora! Prueba AgendyBee gratis.', 'exito');
        });
    }
    
    // ============================================
    // NAVEGACIÓN SUAVE
    // ============================================
    
    const enlacesInternos = document.querySelectorAll('a[href^="#"]');
    enlacesInternos.forEach(function(enlace) {
        enlace.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const destino = document.querySelector(href);
                if (destino) {
                    e.preventDefault();
                    destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // ============================================
    // MENSAJE EN CONSOLA
    // ============================================
    
    console.log('%c🐝 AgendyBee - Gestiona tus citas como una colmena', 'color: #f59e0b; font-size: 16px; font-weight: bold;');
    console.log('%cProyecto académico - Sistemas de Información II', 'color: #3b82f6; font-size: 12px;');
});