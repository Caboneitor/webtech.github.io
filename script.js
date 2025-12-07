const navbar = document.getElementById('navbar');
const scrollThreshold = 80; 


function handleScroll() {
   
    const scrollPosition = document.documentElement.scrollTop;

    if (scrollPosition > scrollThreshold) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}


window.addEventListener('scroll', handleScroll);


handleScroll();

document.addEventListener('DOMContentLoaded', function() {
    //Efecto typewriter en el título y subtítulo
    const titleElement = document.querySelector('.content h1');
    const subtitleElement = document.querySelector('.content p');
    
    if (titleElement && subtitleElement) {
        //Guardar el texto original
        const titleText = titleElement.textContent;
        const subtitleText = subtitleElement.textContent;
        
        titleElement.textContent = '';
        subtitleElement.textContent = '';
        
        //Función para efecto typewriter
        function typeWriter(element, text, speed, callback) {
            let i = 0;
            element.style.opacity = '1';
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else if (callback) {
                    callback();
                }
            }
            
            type();
        }
        
        //Iniciar animaciones secuencialmente
        setTimeout(() => {
            typeWriter(titleElement, titleText, 100, () => {
                setTimeout(() => {
                    typeWriter(subtitleElement, subtitleText, 50, () => {
                        showScrollIndicator();
                    });
                }, 500);
            });
        }, 500);
    }
    
    //Flecha indicadora de scroll
    function showScrollIndicator() {
        const indicator = document.createElement('div');
        indicator.innerHTML = '▼';
        indicator.style.cssText = `
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            font-size: 30px;
            animation: bounce 2s infinite;
            cursor: pointer;
            z-index: 100;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% {transform: translateX(-50%) translateY(0);}
                40% {transform: translateX(-50%) translateY(-10px);}
                60% {transform: translateX(-50%) translateY(-5px);}
            }
        `;
        document.head.appendChild(style);
        
        document.querySelector('.content').appendChild(indicator);
        
        //Hacer scroll al siguiente sección al hacer click
        indicator.addEventListener('click', () => {
            const primeraSeccion = document.querySelector('.seccion-info');
            if (primeraSeccion) {
                primeraSeccion.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
        
        //Ocultar flecha al hacer scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                indicator.style.opacity = '0';
                indicator.style.transition = 'opacity 0.5s';
            }
        });
    }
    
    //Animación de aparición al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('contenido-info') || 
                    entry.target.classList.contains('tarjeta') ||
                    entry.target.classList.contains('titulo-seccion') ||
                    entry.target.classList.contains('subtitulo-seccion')) {
                    
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    if (entry.target.classList.contains('tarjeta')) {
                        const elements = entry.target.querySelectorAll('h3, p, li, ul');
                        elements.forEach((el, index) => {
                            setTimeout(() => {
                                el.style.opacity = '1';
                                el.style.transform = 'translateY(0)';
                            }, index * 100);
                        });
                    }
                }
            }
        });
    }, observerOptions);
    
  
    document.querySelectorAll('.contenido-info, .tarjeta, .titulo-seccion, .subtitulo-seccion').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        observer.observe(el);
    });
    
    //Efecto suave al hacer click en enlaces de navegación
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                //Calcular posición considerando el navbar fijo
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                //Scroll suave
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                //Efecto visual en el enlace clickeado
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                

                setTimeout(() => {
                    if (targetElement.classList.contains('seccion-info') || 
                        targetElement.classList.contains('seccion-principal')) {
                        
                        targetElement.style.animation = 'highlight 3s ease';
                        
                        //Crear y añadir animación CSS
                        if (!document.querySelector('#highlight-animation')) {
                            const highlightStyle = document.createElement('style');
                            highlightStyle.id = 'highlight-animation';
                            highlightStyle.textContent = `
                                @keyframes highlight {
                                    0% { box-shadow: 0 0 0 0 rgba(44, 140, 153, 0.7); }
                                    50% { box-shadow: 0 0 20px 10px rgba(44, 140, 153, 0.3); }
                                    100% { box-shadow: 0 0 0 0 rgba(44, 140, 153, 0); }
                                }
                            `;
                            document.head.appendChild(highlightStyle);
                        }
                    }
                }, 800);
            }
        });
    });
    
    //Animación de aparición periódica para texto largo
    function animateLongText() {
        const paragraphs = document.querySelectorAll('.contenido-info p, .tarjeta p, .tarjeta li');
        
        paragraphs.forEach((p, index) => {
            const words = p.textContent.split(' ');
            p.textContent = '';
            
            words.forEach((word, wordIndex) => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                span.style.opacity = '0';
                span.style.transition = `opacity 0.3s ${(index * 0.1) + (wordIndex * 0.03)}s`;
                p.appendChild(span);
            });
            
            //Mostrar palabras cuando esté en vista
            const paragraphObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const spans = entry.target.querySelectorAll('span');
                        spans.forEach(span => {
                            span.style.opacity = '1';
                        });
                        paragraphObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            paragraphObserver.observe(p);
        });
    }
    
    //Activar animación de texto largo
    setTimeout(animateLongText, 1000);
    
    //Efecto de carga inicial para toda la página
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    
});





 function enviarMensaje(event) {
            event.preventDefault();
            

            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const asunto = document.getElementById('asunto').value;
            const mensaje = document.getElementById('mensaje').value;
            

            if (!nombre || !email || !asunto || !mensaje) {
                alert('Por favor completa todos los campos obligatorios (*)');
                return false;
            }
            

            console.log('Datos del formulario:', {
                nombre,
                email,
                telefono,
                asunto,
                mensaje
            });
            
            alert(`¡Gracias ${nombre}!\nTu mensaje ha sido enviado correctamente.\nTe contactaremos en ${email} en breve.`);
            
            document.getElementById('formularioContacto').reset();
            
            return false;
        }
        
        // Agregar validación en tiempo real
        document.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() === '' && this.hasAttribute('required')) {
                    this.style.borderColor = '#e74c3c';
                } else {
                    this.style.borderColor = '#ddd';
                }
            });
            
            input.addEventListener('input', function() {
                this.style.borderColor = '#3498db';
            });
        });

        