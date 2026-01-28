import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Manifesto = () => {
    const container = useRef();

    useGSAP(() => {
        gsap.from(".manifesto-text", {
            opacity: 0,
            y: 50,
            duration: 1.5,
            scrollTrigger: {
                trigger: container.current,
                start: "top 80%",
            }
        });
    }, { scope: container });

    return (
        <div className="manifesto-section" ref={container}>
            <h2 className="duality-title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>El Manifiesto</h2>
            <p className="manifesto-text">
                "En el vasto vacío del código, no existe ni el bien ni el mal, solo la ejecución.
                Somos los arquitectos del equilibrio, forjando imperios digitales en la frontera
                entre la luz de la innovación y la oscuridad de lo desconocido.
                No buscamos seguidores, buscamos acólitos de la verdad digital."
            </p>
            <div className="manifesto-author">
                — El Arquitecto, Cognisium Lab
            </div>
        </div>
    );
};

export default Manifesto;
