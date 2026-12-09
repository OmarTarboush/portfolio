"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { asset } from "@/lib/asset";

const BODY_W = 1;
const BODY_H = 2.06;
const SCREEN_W = 0.92;
const SCREEN_H = 1.98;
const SCREEN_R = 0.1;

function roundedScreenGeometry() {
  const shape = new THREE.Shape();
  const x = -SCREEN_W / 2;
  const y = -SCREEN_H / 2;
  const r = SCREEN_R;
  shape.moveTo(x + r, y);
  shape.lineTo(x + SCREEN_W - r, y);
  shape.quadraticCurveTo(x + SCREEN_W, y, x + SCREEN_W, y + r);
  shape.lineTo(x + SCREEN_W, y + SCREEN_H - r);
  shape.quadraticCurveTo(x + SCREEN_W, y + SCREEN_H, x + SCREEN_W - r, y + SCREEN_H);
  shape.lineTo(x + r, y + SCREEN_H);
  shape.quadraticCurveTo(x, y + SCREEN_H, x, y + SCREEN_H - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  const geometry = new THREE.ShapeGeometry(shape, 12);
  const position = geometry.attributes.position;
  const uv = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i += 1) {
    uv[i * 2] = (position.getX(i) - x) / SCREEN_W;
    uv[i * 2 + 1] = (position.getY(i) - y) / SCREEN_H;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geometry;
}

/** object-fit: cover, anchored to the top of the screenshot */
function coverTexture(texture: THREE.Texture) {
  const image = texture.image as { width: number; height: number } | undefined;
  if (!image) return texture;
  const screenAspect = SCREEN_W / SCREEN_H;
  const imageAspect = image.width / image.height;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  if (imageAspect > screenAspect) {
    const repeatX = screenAspect / imageAspect;
    texture.repeat.set(repeatX, 1);
    texture.offset.set((1 - repeatX) / 2, 0);
  } else {
    const repeatY = imageAspect / screenAspect;
    texture.repeat.set(1, repeatY);
    texture.offset.set(0, 1 - repeatY);
  }
  texture.needsUpdate = true;
  return texture;
}

type DeviceProps = {
  screens: string[];
  index: number;
  dragRef: React.RefObject<number>;
  reduced: boolean;
};

function Device({ screens, index, dragRef, reduced }: DeviceProps) {
  const group = useRef<THREE.Group>(null);
  const urls = useMemo(() => screens.map(asset), [screens]);
  const textures = useLoader(THREE.TextureLoader, urls);
  useMemo(() => textures.forEach(coverTexture), [textures]);
  const geometry = useMemo(roundedScreenGeometry, []);
  const material = useRef<THREE.MeshBasicMaterial>(null);

  // A change of app spins the phone once; the screen swaps while it is edge-on.
  const spin = useRef({ target: 0, current: 0, shown: index, pending: index });
  const lastIndex = useRef(index);
  useEffect(() => {
    if (index === lastIndex.current) return;
    const forward = (index - lastIndex.current + screens.length) % screens.length <= screens.length / 2;
    spin.current.target += (forward ? 1 : -1) * Math.PI * 2;
    spin.current.pending = index;
    lastIndex.current = index;
    if (reduced) {
      spin.current.current = spin.current.target;
      spin.current.shown = index;
    }
  }, [index, reduced, screens.length]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const s = spin.current;
    const before = s.current;
    s.current = THREE.MathUtils.damp(s.current, s.target, 4.2, delta);
    const remaining = Math.abs(s.target - s.current);
    if (s.shown !== s.pending && (remaining < Math.PI * 1.5 || Math.abs(before - s.current) < 1e-4)) {
      s.shown = s.pending;
    }
    if (material.current) {
      const map = textures[s.shown];
      if (material.current.map !== map) {
        material.current.map = map;
        material.current.needsUpdate = true;
      }
    }
    const pointerY = reduced ? 0 : state.pointer.x * 0.45;
    const pointerX = reduced ? 0 : -state.pointer.y * 0.22;
    const float = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.9) * 0.04;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, s.current + pointerY + (dragRef.current ?? 0) - 0.28, 6, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointerX + 0.05, 6, delta);
    g.position.y = float;
  });

  return (
    <group ref={group}>
      <RoundedBox args={[BODY_W, BODY_H, 0.1]} radius={0.13} smoothness={6}>
        <meshStandardMaterial color="#1b1f27" metalness={0.65} roughness={0.32} />
      </RoundedBox>
      <mesh geometry={geometry} position={[0, 0, 0.0505]}>
        <meshBasicMaterial ref={material} map={textures[index]} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.915, 0.052]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.032, 0.15, 4, 12]} />
        <meshBasicMaterial color="#05070a" />
      </mesh>
      <RoundedBox args={[0.36, 0.36, 0.04]} radius={0.08} position={[-0.22, 0.72, -0.07]}>
        <meshStandardMaterial color="#232833" metalness={0.7} roughness={0.25} />
      </RoundedBox>
      <mesh position={[-0.3, 0.8, -0.095]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.02, 24]} />
        <meshStandardMaterial color="#0b0d12" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[-0.14, 0.64, -0.095]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.02, 24]} />
        <meshStandardMaterial color="#0b0d12" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}

export type Phone3DProps = {
  screens: string[];
  index: number;
  label: string;
  onSwipe?: (direction: 1 | -1) => void;
};

export default function Phone3D({ screens, index, label, onSwipe }: Phone3DProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const dragRef = useRef(0);
  const dragging = useRef<{ x: number; start: number } | null>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const node = wrapper.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapper}
      data-tap
      role="img"
      aria-label={label}
      className="relative h-full w-full touch-pan-y select-none"
      onPointerDown={(event) => {
        dragging.current = { x: event.clientX, start: dragRef.current };
        (event.target as Element).setPointerCapture?.(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragging.current) return;
        dragRef.current = dragging.current.start + (event.clientX - dragging.current.x) * 0.012;
      }}
      onPointerUp={(event) => {
        const drag = dragging.current;
        dragging.current = null;
        if (drag && onSwipe && Math.abs(event.clientX - drag.x) > 90) {
          onSwipe(event.clientX < drag.x ? 1 : -1);
        }
        dragRef.current = 0;
      }}
      onPointerCancel={() => {
        dragging.current = null;
        dragRef.current = 0;
      }}
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.4], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[-3, 4, 5]} intensity={1.6} />
        <directionalLight position={[4, -1, -3]} intensity={0.8} color="#9cc4ff" />
        <Suspense fallback={null}>
          <Device screens={screens} index={index} dragRef={dragRef} reduced={reduced} />
        </Suspense>
        <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={4} blur={2.6} far={2} />
      </Canvas>
    </div>
  );
}
