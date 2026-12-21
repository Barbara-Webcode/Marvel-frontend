import { useEffect, useRef } from "react";

// Animation de fumée réalisée avec Canvas 2D.
// Les particules suivent le curseur et créent une légère brume autour de Doom.
export default function SmokeCanvas({ stageRef, intensity, enabled }) {
  const canvasRef = useRef(null);

  // Conserve les paramètres actuels de l'animation sans recréer
  // les écouteurs d'événements à chaque modification des props.
  const settingsRef = useRef({ intensity, enabled });

  useEffect(() => {
    settingsRef.current = { intensity, enabled };
  }, [intensity, enabled]);

  // Initialise le Canvas, les interactions et la boucle d'animation.
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 1;
    let height = 1;
    let frame = 0;
    let last = 0;
    let raf = 0;

    // Tableau contenant les particules actuellement visibles.
    const smoke = [];

    // Position et état du curseur dans la zone interactive.
    const pointer = { x: 0, y: 0, px: 0, py: 0, active: false, moved: false };

    // Adapte le Canvas aux dimensions de la section et
    // à la densité de pixels de l'écran.
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pointer.x = width * 0.42;
      pointer.y = height * 0.48;
    };

    // Crée une particule avec une position, une vitesse,
    // une taille et une durée de vie légèrement aléatoires.
    const addPuff = (x, y, dx = 0, dy = 0, strength = 1) => {
      // Limite le nombre de particules pour préserver les performances.
      if (smoke.length >= 230) smoke.shift();

      const size = 20 + Math.random() * 25;

      smoke.push({
        x: x + (Math.random() - 0.5) * 15,
        y: y + (Math.random() - 0.5) * 15,
        vx: dx * 0.12 + (Math.random() - 0.5) * 1.45,
        vy: dy * 0.12 - 0.25 - Math.random() * 1.05,
        life: 0,
        maxLife: 60 + Math.random() * 65,
        size,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012,
        seed: Math.random() * 1000,
        strength,
      });
    };

    // Génère des particules sur le trajet du curseur.
    // Plus le déplacement est important, plus de particules sont créées.
    const onMove = (event) => {
      const rect = stage.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const dx = x - pointer.x;
      const dy = y - pointer.y;

      pointer.px = pointer.x;
      pointer.py = pointer.y;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      pointer.moved = true;

      if (settingsRef.current.enabled) {
        const count = Math.min(
          7,
          Math.max(2, Math.floor(Math.hypot(dx, dy) / 11)),
        );

        for (let i = 0; i < count; i++) {
          const t = count <= 1 ? 1 : i / (count - 1);
          addPuff(pointer.px + dx * t, pointer.py + dy * t, dx, dy, 1);
        }
      }
    };

    // Le curseur n'est plus dans la zone interactive.
    const onLeave = () => {
      pointer.active = false;
    };

    // Génère un nuage de fumée supplémentaire lors d'un clic.
    const onDown = (event) => {
      onMove(event);

      if (settingsRef.current.enabled) {
        for (let i = 0; i < 13; i++) {
          addPuff(pointer.x, pointer.y, 0, 0, 1.25);
        }
      }
    };

    // Boucle principale : actualise et dessine les particules.
    const draw = (time) => {
      raf = window.requestAnimationFrame(draw);

      // Limite le rendu à environ 45 images par seconde.
      if (time - last < 1000 / 45) return;

      last = time;
      frame++;

      // Efface l'image précédente avant de dessiner la suivante.
      ctx.clearRect(0, 0, width, height);

      if (!settingsRef.current.enabled) {
        smoke.length = 0;
        return;
      }

      // Ajoute une brume légère même lorsque la souris ne bouge pas.
      if (frame % 3 === 0) {
        addPuff(
          width * (0.3 + Math.random() * 0.28),
          height * (0.64 + Math.random() * 0.18),
          0,
          0,
          0.28,
        );
      }

      const alpha = settingsRef.current.intensity / 100;

      // Le mode "screen" permet de mélanger les lueurs des particules.
      ctx.globalCompositeOperation = "screen";

      // Parcourt les particules pour modifier leur position,
      // réduire progressivement leur opacité et les dessiner.
      for (let i = smoke.length - 1; i >= 0; i--) {
        const p = smoke[i];

        p.life++;

        // Supprime une particule lorsqu'elle a atteint sa durée de vie.
        if (p.life > p.maxLife) {
          smoke.splice(i, 1);
          continue;
        }

        const age = p.life / p.maxLife;

        p.vx *= 0.986;
        p.vy -= 0.003;
        p.x += p.vx + Math.sin(p.life * 0.058 + p.seed) * 0.68;
        p.y += p.vy;
        p.rotation += p.spin;

        // Les particules s'agrandissent tout en devenant transparentes.
        const r = p.size * (1 + age * 1.5);

        const opacity =
          Math.pow(1 - age, 1.45) *
          Math.min(1, age * 8) *
          0.22 *
          alpha *
          p.strength;

        const red = 200 + Math.round(40 * (1 - age));

        // Crée le dégradé qui donne à chaque particule
        // son apparence de fumée lumineuse.
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);

        // Format : rgba(rouge, vert, bleu, opacité)
        glow.addColorStop(0, `rgba(${red},40,45,${opacity})`); // cœur : rouge vif
        glow.addColorStop(0.28, `rgba(180,25,35,${opacity * 0.67})`); // rouge moyen
        glow.addColorStop(0.64, `rgba(110,12,20,${opacity * 0.3})`); // rouge sombre
        glow.addColorStop(1, "rgba(60,5,10,0)"); // bord : totalement transparent

        // Applique une rotation et un étirement à la particule.
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1.35, 0.76);
        ctx.translate(-p.x, -p.y);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    // Démarre l'animation et surveille les changements de dimensions.
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    // Écoute les déplacements, sorties et clics du pointeur.
    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);

    raf = window.requestAnimationFrame(draw);

    // Nettoie les écouteurs et arrête l'animation au démontage.
    return () => {
      observer.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      window.cancelAnimationFrame(raf);
    };
  }, [stageRef]);

  return <canvas className="smoke-canvas" ref={canvasRef} aria-hidden="true" />;
}
