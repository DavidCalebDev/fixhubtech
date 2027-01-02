"use client";

import { useEffect, useRef, useState } from "react";

/** A core and six system modules that split apart and join again. */
export function Hero3D({ labels }: { labels: string[] }) {
    const stage = useRef<HTMLDivElement>(null);
    const paused = useRef(false);
    const [isPaused, setPaused] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const el = stage.current;
        if (!el) return;
        let stop = () => {};
        let cancelled = false;
        (async () => {
            const T = await import("three");
            const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
            const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
            if (cancelled) return;
            const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
            const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
            renderer.toneMapping = T.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 0.9;
            renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
            el.prepend(renderer.domElement);
            const scene = new T.Scene();
            const camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
            const pmrem = new T.PMREMGenerator(renderer);
            const room = new RoomEnvironment(renderer);
            scene.environment = pmrem.fromScene(room, 0.04).texture;
            const sun = new T.DirectionalLight(0xffffff, 1);
            sun.position.set(3, 5, 4);
            scene.add(sun);
            const material = (color: number, metalness: number, roughness: number) =>
                new T.MeshStandardMaterial({ color, metalness, roughness });
            const chrome = material(0xdfe3ea, 1, 0.14);
            const ink = material(0x07080b, 0.6, 0.22);
            const blue = material(0x0028ff, 0.25, 0.2);
            const hub = new T.Group();
            scene.add(hub);
            const core = new T.Mesh(new RoundedBoxGeometry(1.5, 1.5, 1.5, 6, 0.22), blue);
            hub.add(core);
            const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
            const skins = [chrome, ink, chrome, ink, blue, chrome];
            const parts = dirs.map((d, i) => {
                const mesh = new T.Mesh(new RoundedBoxGeometry(d[0] ? 0.5 : 1.5, d[1] ? 0.5 : 1.5, d[2] ? 0.5 : 1.5, 6, 0.16), skins[i]);
                mesh.userData.dir = new T.Vector3(...(d as [number, number, number]));
                hub.add(mesh);
                return mesh;
            });
            const tags = Array.from(el.querySelectorAll<HTMLElement>("[data-label]"));
            const point = new T.Vector3();
            let mx = 0, my = 0, time = 0, width = 0, height = 0, frame = 0, visible = true;
            let last = performance.now();
            const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                mx = (e.clientX - r.left) / r.width - 0.5;
                my = (e.clientY - r.top) / r.height - 0.5;
            };
            el.addEventListener("pointermove", move);
            const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
            observer.observe(el);
            const ease = (v: number) => v * v * (3 - 2 * v);
            const draw = (now: number) => {
                frame = requestAnimationFrame(draw);
                const dt = Math.min(0.05, (now - last) / 1000);
                last = now;
                if (!visible) return;
                if (!paused.current && !reduce) time += dt;
                if (el.clientWidth !== width || el.clientHeight !== height) {
                    width = el.clientWidth;
                    height = el.clientHeight;
                    renderer.setSize(width, height, false);
                    camera.aspect = width / height;
                    camera.position.z = camera.aspect < 1.2 ? 14.5 : 10.6;
                    camera.updateProjectionMatrix();
                }
                const c = (time % 8) / 8;
                const split = reduce ? 0.35 : c < 0.15 ? 0 : c < 0.45 ? ease((c - 0.15) / 0.3) : c < 0.7 ? 1 : ease(1 - (c - 0.7) / 0.3);
                parts.forEach((p) => p.position.copy(p.userData.dir).multiplyScalar(1.02 + split * 0.85));
                core.rotation.y = (split * Math.PI) / 2;
                core.scale.setScalar(1 - 0.12 * split);
                hub.rotation.set(0.48 + my * 0.35, 0.7 + time * 0.25 + mx * 0.6, 0);
                renderer.render(scene, camera);
                hub.updateMatrixWorld();
                tags.forEach((tag, i) => {
                    const part = parts[i];
                    point.copy(part.userData.dir).multiplyScalar(0.35).add(part.position);
                    hub.localToWorld(point).project(camera);
                    const x = ((point.x + 1) / 2) * width - tag.offsetWidth / 2;
                    const y = ((1 - point.y) / 2) * height - 17;
                    tag.style.transform = `translate(${Math.max(0, Math.min(width - tag.offsetWidth, x))}px, ${Math.max(0, Math.min(height - 34, y))}px)`;
                    tag.style.opacity = String(Math.max(0, Math.min(1, (split - 0.5) * 2.5)));
                });
            };
            frame = requestAnimationFrame(draw);
            stop = () => {
                cancelAnimationFrame(frame);
                observer.disconnect();
                el.removeEventListener("pointermove", move);
                scene.traverse((o) => { if (o instanceof T.Mesh) o.geometry.dispose(); });
                [chrome, ink, blue].forEach((m) => m.dispose());
                pmrem.dispose();
                renderer.dispose();
                renderer.domElement.remove();
            };
        })().catch((error) => { console.error("3D hero failed:", error); setFailed(true); });
        return () => { cancelled = true; stop(); };
    }, []);

    return (
        <div ref={stage} className="fx-stage" role="img" aria-label="A cube splitting into system modules and joining again">
            <div className="fx-ghost" aria-hidden="true">FIXHUB</div>
            {failed && <p className="fx-fallback">3D view is not available on this device.</p>}
            {!failed && labels.slice(0, 6).map((l, i) => <span key={i} data-label className="fx-label">{l}</span>)}
            {!failed && (
                <button type="button" className="fx-pause" onClick={() => { paused.current = !isPaused; setPaused(!isPaused); }}>
                    {isPaused ? "Play motion" : "Pause motion"}
                </button>
            )}
        </div>
    );
}
