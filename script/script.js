
gsap.registerPlugin(Draggable);

// Elementos HTML
const ring = document.getElementById("ring");
const dragger = document.getElementById("dragger");

// Imagens locais do projeto
const imagens = [
    "./img/1.jpeg",
    "./img/2.jpeg",
    "./img/3.jpeg",
    "./img/4.jpeg",
    "./img/5.jpeg",
    "./img/6.jpeg",
    "./img/7.jpeg",
    "./img/8.jpeg",
    "./img/9.jpeg",
    "./img/10.jpeg"
    
    
    
];

let xPos = 0;

// Configuração e animação da galeria
gsap.timeline()
    .set(dragger, {
        opacity: 0
    })

    .set(ring, {
        rotationY: 180
    })

    .set(".img", {
        rotateY: (i) => i * -36,
        transformOrigin: "50% 50% 500px",
        z: -500,

        // Carrega as imagens locais
        backgroundImage: (i) => `url(${imagens[i]})`,

        // Configuração das imagens
        backgroundSize: "cover",
        backgroundPosition: "center center",

        backfaceVisibility: "hidden"
    })

    // Animação inicial
    .from(".img", {
        duration: 1.5,
        y: 200,
        opacity: 0,
        stagger: 0.1,
        ease: "expo"
    });

// Interação de arrastar
Draggable.create(dragger, {

    onDragStart: (e) => {
        if (e.touches) {
            e.clientX = e.touches[0].clientX;
        }

        xPos = Math.round(e.clientX);
    },

    onDrag: (e) => {
        if (e.touches) {
            e.clientX = e.touches[0].clientX;
        }

        gsap.to(ring, {
            rotationY: "-=" + (
                (Math.round(e.clientX) - xPos) % 360
            )
        });

        xPos = Math.round(e.clientX);
    },

    onDragEnd: () => {
        gsap.set(dragger, {
            x: 0,
            y: 0
        });
    }

});
