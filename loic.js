/* =========================================================
   AKPESON PORTFOLIO
   FUTURISTIC JAVASCRIPT SYSTEM
   ========================================================= */


/* =========================================================
   🌌 CANVAS
   ========================================================= */

const canvas = document.getElementById("space-bg");

const ctx = canvas.getContext("2d");

let width;
let height;


function resizeCanvas() {

    width = canvas.width = window.innerWidth;

    height = canvas.height = window.innerHeight;

}


resizeCanvas();

window.addEventListener("resize", resizeCanvas);



/* =========================================================
   🖱️ MOUSE
   ========================================================= */

const mouse = {

    x: null,

    y: null,

    radius: 160

};


window.addEventListener(
    "mousemove",
    event => {

        mouse.x = event.clientX;

        mouse.y = event.clientY;

    }
);


window.addEventListener(
    "mouseout",
    () => {

        mouse.x = null;

        mouse.y = null;

    }
);



/* =========================================================
   ✦ PARTICLES
   ========================================================= */

const particles = [];

const particleCount =
    window.innerWidth < 700
        ? 55
        : 100;


for (
    let i = 0;
    i < particleCount;
    i++
) {

    particles.push({

        x: Math.random() * width,

        y: Math.random() * height,

        vx:
            (Math.random() - 0.5)
            * 0.45,

        vy:
            (Math.random() - 0.5)
            * 0.45,

        radius:
            Math.random() * 1.7
            + 0.5

    });

}



/* =========================================================
   ⚛️ ATOMS
   ========================================================= */

const atoms = [];

const atomCount =
    window.innerWidth < 700
        ? 3
        : 7;


for (
    let i = 0;
    i < atomCount;
    i++
) {

    atoms.push({

        x: Math.random() * width,

        y: Math.random() * height,

        vx:
            (Math.random() - 0.5)
            * 0.25,

        vy:
            (Math.random() - 0.5)
            * 0.25,

        radius:
            Math.random() * 15
            + 25,

        angle:
            Math.random()
            * Math.PI
            * 2,

        speed:
            Math.random() * 0.006
            + 0.004

    });

}



/* =========================================================
   ✦ DRAW PARTICLE
   ========================================================= */

function drawParticle(p) {

    ctx.beginPath();

    ctx.arc(
        p.x,
        p.y,
        p.radius,
        0,
        Math.PI * 2
    );

    ctx.fillStyle =
        "rgba(0,247,255,0.75)";

    ctx.shadowBlur = 10;

    ctx.shadowColor =
        "#00f7ff";

    ctx.fill();

    ctx.shadowBlur = 0;

}



/* =========================================================
   🔗 CONNECT PARTICLES
   ========================================================= */

function connectParticles() {

    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const p1 = particles[i];

            const p2 = particles[j];


            const dx =
                p1.x - p2.x;

            const dy =
                p1.y - p2.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (distance < 140) {

                const opacity =
                    1 -
                    distance / 140;


                ctx.beginPath();

                ctx.moveTo(
                    p1.x,
                    p1.y
                );

                ctx.lineTo(
                    p2.x,
                    p2.y
                );


                ctx.strokeStyle =
                    `rgba(
                        0,
                        247,
                        255,
                        ${opacity * 0.18}
                    )`;


                ctx.lineWidth = 0.7;

                ctx.stroke();

            }

        }

    }

}



/* =========================================================
   ⚛️ DRAW ATOM
   ========================================================= */

function drawAtom(atom) {

    atom.angle += atom.speed;


    /* Noyau */

    ctx.beginPath();

    ctx.arc(
        atom.x,
        atom.y,
        4,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        "#00f7ff";


    ctx.shadowBlur = 18;

    ctx.shadowColor =
        "#00f7ff";


    ctx.fill();

    ctx.shadowBlur = 0;



    /* Orbites */

    for (
        let i = 0;
        i < 3;
        i++
    ) {

        const rotation =
            atom.angle
            + i * Math.PI / 3;


        ctx.save();


        ctx.translate(
            atom.x,
            atom.y
        );


        ctx.rotate(rotation);


        /* Orbite */

        ctx.beginPath();

        ctx.ellipse(

            0,
            0,

            atom.radius,
            atom.radius * 0.42,

            0,
            0,
            Math.PI * 2

        );


        ctx.strokeStyle =
            "rgba(0,247,255,0.16)";


        ctx.lineWidth = 1;

        ctx.stroke();



        /* Électron */

        const electronAngle =
            atom.angle * 3 + i;


        const electronX =
            atom.radius
            * Math.cos(
                electronAngle
            );


        const electronY =
            atom.radius
            * 0.42
            * Math.sin(
                electronAngle
            );


        ctx.beginPath();


        ctx.arc(

            electronX,

            electronY,

            2.2,

            0,

            Math.PI * 2

        );


        ctx.fillStyle =
            "#00f7ff";


        ctx.shadowBlur = 10;

        ctx.shadowColor =
            "#00f7ff";


        ctx.fill();

        ctx.shadowBlur = 0;


        ctx.restore();

    }

}



/* =========================================================
   🧬 CONNECT ATOMS
   ========================================================= */

function connectAtoms() {

    for (
        let i = 0;
        i < atoms.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < atoms.length;
            j++
        ) {

            const a = atoms[i];

            const b = atoms[j];


            const dx =
                a.x - b.x;

            const dy =
                a.y - b.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (distance < 190) {

                const opacity =
                    1 -
                    distance / 190;


                ctx.beginPath();

                ctx.moveTo(
                    a.x,
                    a.y
                );

                ctx.lineTo(
                    b.x,
                    b.y
                );


                ctx.strokeStyle =
                    `rgba(
                        121,
                        92,
                        255,
                        ${opacity * 0.2}
                    )`;


                ctx.lineWidth = 1;

                ctx.stroke();

            }

        }

    }

}



/* =========================================================
   💥 PARTICLE COLLISION
   ========================================================= */

function particleCollision() {

    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const p1 = particles[i];

            const p2 = particles[j];


            const dx =
                p1.x - p2.x;

            const dy =
                p1.y - p2.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance < 35 &&
                distance > 0
            ) {

                const force =
                    (35 - distance)
                    / 35;


                const angle =
                    Math.atan2(
                        dy,
                        dx
                    );


                p1.vx +=
                    Math.cos(angle)
                    * force
                    * 0.01;


                p1.vy +=
                    Math.sin(angle)
                    * force
                    * 0.01;


                p2.vx -=
                    Math.cos(angle)
                    * force
                    * 0.01;


                p2.vy -=
                    Math.sin(angle)
                    * force
                    * 0.01;

            }

        }

    }

}



/* =========================================================
   🖱️ MOUSE INTERACTION
   ========================================================= */

function mouseInteraction() {

    if (
        mouse.x === null ||
        mouse.y === null
    ) {

        return;

    }


    particles.forEach(p => {

        const dx =
            p.x - mouse.x;

        const dy =
            p.y - mouse.y;


        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy
            );


        if (
            distance <
                mouse.radius &&
            distance > 0
        ) {

            const force =
                (
                    mouse.radius
                    - distance
                )
                / mouse.radius;


            const angle =
                Math.atan2(
                    dy,
                    dx
                );


            p.vx +=
                Math.cos(angle)
                * force
                * 0.008;


            p.vy +=
                Math.sin(angle)
                * force
                * 0.008;

        }

    });

}



/* =========================================================
   🌌 UPDATE PARTICLES
   ========================================================= */

function updateParticles() {

    particles.forEach(p => {

        p.x += p.vx;

        p.y += p.vy;


        /* Bords */

        if (p.x < -10)
            p.x = width + 10;


        if (p.x > width + 10)
            p.x = -10;


        if (p.y < -10)
            p.y = height + 10;


        if (p.y > height + 10)
            p.y = -10;


        /* Stabilisation */

        p.vx *= 0.999;

        p.vy *= 0.999;


        if (
            Math.abs(p.vx)
            < 0.03
        ) {

            p.vx +=
                (
                    Math.random()
                    - 0.5
                ) * 0.004;

        }


        if (
            Math.abs(p.vy)
            < 0.03
        ) {

            p.vy +=
                (
                    Math.random()
                    - 0.5
                ) * 0.004;

        }

    });

}



/* =========================================================
   ⚛️ UPDATE ATOMS
   ========================================================= */

function updateAtoms() {

    atoms.forEach(atom => {

        atom.x += atom.vx;

        atom.y += atom.vy;


        if (
            atom.x < -100
        ) {

            atom.x =
                width + 100;

        }


        if (
            atom.x >
            width + 100
        ) {

            atom.x = -100;

        }


        if (
            atom.y < -100
        ) {

            atom.y =
                height + 100;

        }


        if (
            atom.y >
            height + 100
        ) {

            atom.y = -100;

        }

    });

}



/* =========================================================
   ✨ SECTION REVEAL
   ========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("active");

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    element => {

        observer.observe(element);

    }
);



/* =========================================================
   🌌 MAIN ANIMATION
   ========================================================= */

function animate() {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    updateParticles();

    particleCollision();

    mouseInteraction();

    connectParticles();


    updateAtoms();

    connectAtoms();


    particles.forEach(
        drawParticle
    );


    atoms.forEach(
        drawAtom
    );


    requestAnimationFrame(
        animate
    );

}


animate();




/* =========================================================
   🚀 CONSOLE
   ========================================================= */

console.log(
    "%c AKPESON // DIGITAL UNIVERSE ",
    "color:#00f7ff;font-size:16px;font-weight:bold;"
);

console.log(
    "%c Future AI & Software Engineer ",
    "color:#795cff;font-size:12px;"
);