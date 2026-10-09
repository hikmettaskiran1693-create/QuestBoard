// Hilfs Komponente für die Partikel im Background der Seiten.

import "./ParticleBackground.css";
import type { CSSProperties } from "react"; // mithilfe von style übergeben wir CSS-Variablen --particle-color direkt an das DIV. 
// CSSPROPERTIES Hilft das Typescript unseren selbst definierten CSS-Variablennamen zu akzeptieren



type ParticleBackgroundProps = {
    count: number
    color: string | string[];
    seed?: number;  // optional bestimmung wieviel Partikelverteilung erstellt wird.
}

type ParticleSettings = {
    top: number;
    left: number;
    size: number;
    moveX: number;
    moveY: number;
    duration: number;
    delay: number;
};

const particleSettings: ParticleSettings[] = [
    { top: 25, left: 30, size: 5, moveX: 25, moveY: -30, duration: 7, delay: -2 },
    { top: 60, left: 65, size: 7, moveX: -20, moveY: -35, duration: 10, delay: -5 },
    { top: 40, left: 85, size: 4, moveX: 5, moveY: -40, duration: 12, delay: -8 },
    { top: 15, left: 45, size: 9, moveX: -30, moveY: -15, duration: 13, delay: -4 },
    { top: 75, left: 20, size: 3, moveX: 35, moveY: -10, duration: 8, delay: -6 },
    { top: 50, left: 50, size: 6, moveX: -15, moveY: 20, duration: 11, delay: -3 },
    { top: 80, left: 75, size: 5, moveX: 20, moveY: -25, duration: 9, delay: -7 },
    { top: 20, left: 90, size: 7, moveX: -25, moveY: 15, duration: 14, delay: -9 },
    { top: 65, left: 40, size: 4, moveX: 10, moveY: -35, duration: 8, delay: -1 },
    { top: 35, left: 15, size: 9, moveX: 30, moveY: -20, duration: 15, delay: -11 },
    { top: 85, left: 55, size: 3, moveX: -10, moveY: -30, duration: 10, delay: -4 },
    { top: 10, left: 70, size: 6, moveX: -35, moveY: 10, duration: 12, delay: -6 },
    { top: 33, left: 18, size: 4, moveX: -15, moveY: -25, duration: 9, delay: -3 },
    { top: 49, left: 12, size: 6, moveX: 20, moveY: -35, duration: 11, delay: -6 },
    { top: 69, left: 20, size: 5, moveX: -25, moveY: -15, duration: 10, delay: -4 },
    { top: 63, left: 78, size: 4, moveX: 15, moveY: -30, duration: 8, delay: -2 },
    { top: 74, left: 88, size: 7, moveX: -20, moveY: 20, duration: 12, delay: -7 },
    { top: 83, left: 76, size: 5, moveX: 25, moveY: -20, duration: 9, delay: -5 },
    { top: 85, left: 16, size: 9, moveX: -30, moveY: -40, duration: 6, delay: -2 },
    { top: 93, left: 10, size: 5, moveX: 20, moveY: -30, duration: 12, delay: -4 },
    { top: 95, left: 26, size: 5, moveX: -15, moveY: -45, duration: 17, delay: -9 },
];

// funktion die für jeden Partikel individuelle Werte berechnet.
function generateParticle(  
    index: number,
    seed: number
): ParticleSettings {

    const random = (offset: number) => {
        const value = Math.sin(
            (index + 1) * 12.9898 +
            (seed + offset) * 78.233
        ) * 43758.5453;

        return value - Math.floor(value);
    };

    return {
        top: 8 + random(1) * 84,
        left: 8 + random(2) * 84,

        size: 3 + Math.round(random(3) * 6),

        moveX: Math.round(-35 + random(4) * 70),
        moveY: Math.round(-45 + random(5) * 60),

        duration: 7 + Math.round(random(6) * 10),
        delay: -Math.round(random(7) * 15)
    };
}



function ParticleBackground({ count, color, seed = 0 }: ParticleBackgroundProps) {   // mithilfe von destructuring direkt auf den prop "count" zugreifen, weil wir nur das benötigen

    // Da ich für HomePage vorher 21 partikel individuell erstellt hatte werden diese immernoch auf der HomePage 
    // generiert und für die anderen Pages durch seed automatisch erzeugt
const particles = Array.from(
    { length: count },
    (_, index) => {

        if (seed === 0 && index < particleSettings.length) {
            return particleSettings[index];
        }

        return generateParticle(index, seed);
    }
);

 


return (

// erstellt aus jeder Zahl ein Particle
<div className="PageParticleContainer"
    style={{ "--particle-color": color } as CSSProperties}
    >    
{particles.map((particle, index) => {
    const particleColor = Array.isArray(color)
        ? color[index % color.length]
        : color;

    return (
        <span
            key={index}
            className={`PageParticle ${
                [14, 18, 20].includes(index) ? "strongGlow" : ""
            }`}
            style={{
                top: `${particle.top}%`,
                left: `${particle.left}%`,

                width: `${particle.size}px`,
                height: `${particle.size}px`,

                "--move-x": `${particle.moveX}px`,
                "--move-y": `${particle.moveY}px`,
                "--particle-color": particleColor,

                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
            } as CSSProperties}
        />
    );
})}
</div>


)
}
export default ParticleBackground