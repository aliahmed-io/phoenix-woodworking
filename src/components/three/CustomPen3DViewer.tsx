'use client';

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import {
  createFiligreeBandTexture,
  createFountainNibTexture,
  createWalnutBoxTexture,
  createWoodTextureSet,
} from './woodTextures';

export interface CustomPen3DProps {
  penStyleId: string;
  woodId: string;
  finishId: 'ca-gloss' | 'ca-satin' | 'pen-oil' | 'friction-polish' | 'paste-wax';
  platingId: string;
  tipStyleId:
    | 'tapered-ballpoint'
    | 'threaded-fountain'
    | 'two-tone-fountain'
    | 'bullet-cone'
    | 'stylus-tip';
  jewelryAccentId:
    | 'classic-enamel'
    | 'pave-crystals'
    | 'filigree-engraved'
    | 'ruby-cabochon'
    | 'sapphire-cabochon';
  giftBoxId: 'velvet-sleeve' | 'single-wood-box' | 'double-wood-box' | 'display-window-box';
  engravingEnabled: boolean;
  engravingPlacement: 'box-lid' | 'pen-barrel' | 'both';
  engravingLine1: string;
  engravingLine2: string;
  engravingFont: 'classic-serif' | 'modern-sans' | 'cursive-script';
  engravingFillId: 'natural-burn' | 'gold-fill' | 'silver-fill';
}

const PLATING_COLORS: Record<string, { color: string; roughness: number; metalness: number }> = {
  '24k-gold': { color: '#e3be58', roughness: 0.13, metalness: 0.96 },
  'antique-gold': { color: '#ad8d44', roughness: 0.26, metalness: 0.92 },
  'antique-brass': { color: '#917444', roughness: 0.32, metalness: 0.9 },
  chrome: { color: '#dce2e6', roughness: 0.11, metalness: 0.97 },
  gunmetal: { color: '#4c5359', roughness: 0.22, metalness: 0.92 },
};

const FINISH_PHYSICS: Record<
  CustomPen3DProps['finishId'],
  { roughness: number; clearcoat: number; clearcoatRoughness: number; bumpScale: number }
> = {
  'ca-gloss': { roughness: 0.12, clearcoat: 1.0, clearcoatRoughness: 0.035, bumpScale: 0.006 },
  'ca-satin': { roughness: 0.36, clearcoat: 0.65, clearcoatRoughness: 0.32, bumpScale: 0.012 },
  'pen-oil': { roughness: 0.56, clearcoat: 0.12, clearcoatRoughness: 0.55, bumpScale: 0.025 },
  'friction-polish': {
    roughness: 0.3,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    bumpScale: 0.016,
  },
  'paste-wax': { roughness: 0.5, clearcoat: 0.18, clearcoatRoughness: 0.46, bumpScale: 0.022 },
};

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function createTurnedBarrelGeo(
  length: number,
  radiusBottom: number,
  midBulge: number,
  radiusTop: number,
  segments = 64,
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t - 0.5) * length;
    const base = THREE.MathUtils.lerp(radiusBottom, radiusTop, t);
    const bulge = Math.sin(t * Math.PI) * midBulge;
    pts.push(new THREE.Vector2(Math.max(0.02, base + bulge), y));
  }
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

function createFountainNibGeo(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.088, 0);
  shape.quadraticCurveTo(-0.128, 0.2, -0.118, 0.34);
  shape.quadraticCurveTo(-0.062, 0.55, -0.006, 0.76);
  shape.lineTo(0.006, 0.76);
  shape.quadraticCurveTo(0.062, 0.55, 0.118, 0.34);
  shape.quadraticCurveTo(0.128, 0.2, 0.088, 0);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0.32, 0.021, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
    curveSegments: 18,
  });
  geo.center();
  return geo;
}

function createClipBladeGeo(isDragon: boolean): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  if (isDragon) {
    shape.moveTo(-0.038, 0);
    shape.lineTo(0.038, 0);
    shape.lineTo(0.046, 0.35);
    shape.lineTo(0.032, 0.52);
    shape.lineTo(0.048, 0.85);
    shape.lineTo(0.03, 1.05);
    shape.lineTo(0.042, 1.38);
    shape.quadraticCurveTo(0.024, 1.54, 0, 1.58);
    shape.quadraticCurveTo(-0.024, 1.54, -0.042, 1.38);
    shape.lineTo(-0.03, 1.05);
    shape.lineTo(-0.048, 0.85);
    shape.lineTo(-0.032, 0.52);
    shape.lineTo(-0.046, 0.35);
    shape.closePath();
  } else {
    shape.moveTo(-0.048, 0);
    shape.lineTo(0.048, 0);
    shape.lineTo(0.038, 1.28);
    shape.quadraticCurveTo(0.032, 1.48, 0, 1.54);
    shape.quadraticCurveTo(-0.032, 1.48, -0.038, 1.28);
    shape.closePath();
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

interface PenDimensions {
  lowerLen: number;
  lowerBotR: number;
  lowerBulge: number;
  lowerTopR: number;
  upperLen: number;
  upperBotR: number;
  upperBulge: number;
  upperTopR: number;
  bandHeight: number;
  bandRadius: number;
  finialTopR: number;
  clipStandOffZ: number;
}

function getPenDimensions(styleId: string): PenDimensions {
  if (styleId === 'bolt-action') {
    return {
      lowerLen: 2.75,
      lowerBotR: 0.185,
      lowerBulge: 0.008,
      lowerTopR: 0.19,
      upperLen: 0,
      upperBotR: 0.19,
      upperBulge: 0,
      upperTopR: 0.19,
      bandHeight: 0,
      bandRadius: 0.195,
      finialTopR: 0.185,
      clipStandOffZ: 0.245,
    };
  }
  if (styleId === 'fountain-pen') {
    return {
      lowerLen: 1.65,
      lowerBotR: 0.165,
      lowerBulge: 0.02,
      lowerTopR: 0.19,
      upperLen: 1.62,
      upperBotR: 0.195,
      upperBulge: 0.018,
      upperTopR: 0.18,
      bandHeight: 0.24,
      bandRadius: 0.205,
      finialTopR: 0.165,
      clipStandOffZ: 0.255,
    };
  }
  if (styleId === 'dragon-specialty') {
    return {
      lowerLen: 1.65,
      lowerBotR: 0.168,
      lowerBulge: 0.032,
      lowerTopR: 0.196,
      upperLen: 1.62,
      upperBotR: 0.2,
      upperBulge: 0.03,
      upperTopR: 0.182,
      bandHeight: 0.26,
      bandRadius: 0.215,
      finialTopR: 0.168,
      clipStandOffZ: 0.272,
    };
  }
  return {
    lowerLen: 1.68,
    lowerBotR: 0.155,
    lowerBulge: 0.022,
    lowerTopR: 0.182,
    upperLen: 1.56,
    upperBotR: 0.182,
    upperBulge: 0.018,
    upperTopR: 0.165,
    bandHeight: 0.22,
    bandRadius: 0.195,
    finialTopR: 0.15,
    clipStandOffZ: 0.238,
  };
}

const CRYSTAL_BAND_ANGLES = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
const CRYSTAL_CLIP_OFFSETS = Array.from({ length: 10 }, (_, i) => -0.14 - i * 0.125);
const THREAD_OFFSETS = [-0.035, -0.07, -0.105, -0.14];

function PenAssembly({
  props,
  autoRotate,
  reducedMotion,
}: {
  props: CustomPen3DProps;
  autoRotate: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const engravingOnBarrel =
    props.engravingEnabled &&
    (props.engravingPlacement === 'pen-barrel' || props.engravingPlacement === 'both');

  const woodTex = useMemo(
    () =>
      createWoodTextureSet({
        woodId: props.woodId,
        engravingText: engravingOnBarrel
          ? {
              line1: props.engravingLine1,
              line2: props.engravingLine2,
              font: props.engravingFont,
              fill: props.engravingFillId,
            }
          : undefined,
      }),
    [
      props.woodId,
      engravingOnBarrel,
      props.engravingLine1,
      props.engravingLine2,
      props.engravingFont,
      props.engravingFillId,
    ],
  );

  const plating = PLATING_COLORS[props.platingId] ?? PLATING_COLORS['antique-gold']!;
  const finish = FINISH_PHYSICS[props.finishId];

  const filigreeTex = useMemo(
    () =>
      props.jewelryAccentId === 'filigree-engraved'
        ? createFiligreeBandTexture(plating.color)
        : null,
    [props.jewelryAccentId, plating.color],
  );

  const isTwoToneNib = props.tipStyleId === 'two-tone-fountain';
  const isFountainTip =
    props.tipStyleId === 'threaded-fountain' ||
    props.tipStyleId === 'two-tone-fountain' ||
    (props.penStyleId === 'fountain-pen' && props.tipStyleId === 'tapered-ballpoint');

  const nibTex = useMemo(
    () => (isFountainTip ? createFountainNibTexture(isTwoToneNib) : null),
    [isFountainTip, isTwoToneNib],
  );

  useEffect(() => {
    return () => {
      woodTex.dispose();
      filigreeTex?.dispose();
      nibTex?.dispose();
    };
  }, [woodTex, filigreeTex, nibTex]);

  const dim = useMemo(() => getPenDimensions(props.penStyleId), [props.penStyleId]);
  const isBolt = props.penStyleId === 'bolt-action';
  const isDragon = props.penStyleId === 'dragon-specialty';
  const hasPaveCrystals = props.jewelryAccentId === 'pave-crystals';
  const hasRubyCrown = props.jewelryAccentId === 'ruby-cabochon' || isDragon;
  const hasSapphireCrown = props.jewelryAccentId === 'sapphire-cabochon';

  const lowerGeo = useMemo(
    () => createTurnedBarrelGeo(dim.lowerLen, dim.lowerBotR, dim.lowerBulge, dim.lowerTopR),
    [dim],
  );

  const upperGeo = useMemo(
    () =>
      dim.upperLen > 0
        ? createTurnedBarrelGeo(dim.upperLen, dim.upperBotR, dim.upperBulge, dim.upperTopR)
        : null,
    [dim],
  );

  const nibGeo = useMemo(() => createFountainNibGeo(), []);
  const clipGeo = useMemo(() => createClipBladeGeo(isDragon), [isDragon]);

  useEffect(() => {
    return () => {
      lowerGeo.dispose();
      upperGeo?.dispose();
      nibGeo.dispose();
      clipGeo.dispose();
    };
  }, [lowerGeo, upperGeo, nibGeo, clipGeo]);

  useFrame(({ clock }) => {
    if (groupRef.current && autoRotate && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.14;
    }
  });

  const bandY = 0.04;
  const lowerCenterY = isBolt ? -0.1 : bandY - dim.bandHeight / 2 - dim.lowerLen / 2;
  const lowerTipEdgeY = lowerCenterY - dim.lowerLen / 2;
  const upperCenterY = isBolt ? 0 : bandY + dim.bandHeight / 2 + dim.upperLen / 2;
  const finialBaseY = isBolt
    ? lowerCenterY + dim.lowerLen / 2
    : upperCenterY + dim.upperLen / 2;

  const penElevationY = props.giftBoxId === 'velvet-sleeve' ? 0.02 : 0.08;

  return (
    <group
      ref={groupRef}
      position={[0, penElevationY, 0.06]}
      rotation={[0.16, 0, Math.PI / 2]}
    >
      {/* Lower Turned Barrel */}
      <mesh geometry={lowerGeo} position={[0, lowerCenterY, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={woodTex.map}
          bumpMap={woodTex.bumpMap}
          bumpScale={finish.bumpScale}
          roughness={finish.roughness}
          metalness={props.woodId === 'acrylic-swirl' ? 0.08 : 0.02}
          clearcoat={finish.clearcoat}
          clearcoatRoughness={finish.clearcoatRoughness}
        />
      </mesh>

      {/* Upper Turned Barrel */}
      {!isBolt && upperGeo && (
        <mesh geometry={upperGeo} position={[0, upperCenterY, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={woodTex.map}
            bumpMap={woodTex.bumpMap}
            bumpScale={finish.bumpScale}
            roughness={finish.roughness}
            metalness={props.woodId === 'acrylic-swirl' ? 0.08 : 0.02}
            clearcoat={finish.clearcoat}
            clearcoatRoughness={finish.clearcoatRoughness}
          />
        </mesh>
      )}

      {/* Center Band with Jewelry / Filigree / Enamel Accents */}
      {!isBolt && (
        <group position={[0, bandY, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[dim.bandRadius, dim.bandRadius, dim.bandHeight, 64]} />
            {filigreeTex ? (
              <meshStandardMaterial
                map={filigreeTex.map}
                bumpMap={filigreeTex.bumpMap}
                bumpScale={0.015}
                metalness={plating.metalness}
                roughness={plating.roughness + 0.06}
              />
            ) : (
              <meshStandardMaterial
                color={plating.color}
                metalness={plating.metalness}
                roughness={plating.roughness}
              />
            )}
          </mesh>

          {/* Double-row Pavé Crystals encircling center band (inspired by Photo 2!) */}
          {hasPaveCrystals ? (
            <>
              {[-dim.bandHeight * 0.28, dim.bandHeight * 0.28].map((rowY) =>
                CRYSTAL_BAND_ANGLES.map((angle, idx) => (
                  <mesh
                    key={`${rowY}-${idx}`}
                    position={[
                      Math.cos(angle) * (dim.bandRadius + 0.008),
                      rowY,
                      Math.sin(angle) * (dim.bandRadius + 0.008),
                    ]}
                    rotation={[0, -angle, Math.PI / 4]}
                  >
                    <octahedronGeometry args={[0.021, 0]} />
                    <meshPhysicalMaterial
                      color="#f8fdff"
                      roughness={0.04}
                      metalness={0.15}
                      clearcoat={1}
                      reflectivity={1}
                    />
                  </mesh>
                )),
              )}
            </>
          ) : (
            <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[dim.bandRadius + 0.002, 0.015, 16, 64]} />
              <meshStandardMaterial
                color={
                  hasSapphireCrown ? '#02537e' : hasRubyCrown ? '#6b1210' : '#161412'
                }
                metalness={0.35}
                roughness={0.38}
              />
            </mesh>
          )}

          {/* Upper & lower stepped bevel shoulders */}
          <mesh position={[0, dim.bandHeight / 2 - 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[dim.bandRadius - 0.002, 0.012, 16, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness * 0.85}
            />
          </mesh>
          <mesh position={[0, -dim.bandHeight / 2 + 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[dim.bandRadius - 0.002, 0.012, 16, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness * 0.85}
            />
          </mesh>
        </group>
      )}

      {/* Pen Tip / Nib Assembly */}
      {isFountainTip ? (
        <group position={[0, lowerTipEdgeY, 0]}>
          {/* Threaded Coupler Section (inspired by Photo 1!) */}
          <mesh position={[0, -0.09, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR - 0.005, dim.lowerBotR - 0.012, 0.18, 48]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          {THREAD_OFFSETS.map((ty) => (
            <mesh key={ty} position={[0, ty, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[dim.lowerBotR - 0.004, 0.007, 10, 48]} />
              <meshStandardMaterial
                color={plating.color}
                metalness={plating.metalness}
                roughness={plating.roughness * 0.8}
              />
            </mesh>
          ))}

          {/* Long Slender Metallic Grip Section */}
          <mesh position={[0, -0.42, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR - 0.028, 0.115, 0.5, 48]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness * 0.85}
            />
          </mesh>

          {/* Black Accent Ring with Contrasting Gold or Silver Pinstripe */}
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[0.116, 0.108, 0.09, 48]} />
            <meshStandardMaterial color="#141414" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0, -0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.115, 0.008, 12, 48]} />
            <meshStandardMaterial
              color={isTwoToneNib ? '#e2e8ee' : plating.color}
              metalness={0.97}
              roughness={0.1}
            />
          </mesh>

          {/* Ribbed Black Ebonite Ink Feed */}
          <mesh position={[0, -0.96, -0.024]}>
            <cylinderGeometry args={[0.092, 0.028, 0.46, 24]} />
            <meshStandardMaterial color="#161616" roughness={0.55} metalness={0.12} />
          </mesh>

          {/* Ornate Engraved Fountain Nib (Solid 24k Gold vs. Two-Tone Gold & Rhodium) */}
          <mesh
            geometry={nibGeo}
            position={[0, -1.06, 0.036]}
            rotation={[0.05, 0, Math.PI]}
            castShadow
          >
            <meshStandardMaterial
              map={nibTex ?? undefined}
              color={isTwoToneNib ? '#f2f6fa' : '#f0cb62'}
              metalness={0.97}
              roughness={0.11}
            />
          </mesh>
          {/* Distinct Gold Trim Shoulders on Two-Tone Filigree Nib */}
          {isTwoToneNib && (
            <mesh position={[0, -0.94, 0.048]} rotation={[0.05, 0, 0]}>
              <boxGeometry args={[0.075, 0.36, 0.012]} />
              <meshStandardMaterial color="#e6be52" metalness={0.98} roughness={0.1} />
            </mesh>
          )}
        </group>
      ) : props.tipStyleId === 'bullet-cone' ? (
        <group position={[0, lowerTipEdgeY, 0]}>
          {/* Cartridge rimmed shoulder */}
          <mesh position={[0, -0.035, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR + 0.012, dim.lowerBotR + 0.012, 0.07, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          {/* Stepped cartridge body */}
          <mesh position={[0, -0.18, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR, dim.lowerBotR * 0.82, 0.24, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          {/* Ogive bullet taper */}
          <mesh position={[0, -0.49, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR * 0.82, 0.036, 0.4, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness * 0.85}
            />
          </mesh>
          <mesh position={[0, -0.71, 0]}>
            <sphereGeometry args={[0.024, 20, 20]} />
            <meshStandardMaterial color="#181818" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ) : props.tipStyleId === 'stylus-tip' ? (
        <group position={[0, lowerTipEdgeY, 0]}>
          <mesh position={[0, -0.025, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR + 0.006, dim.lowerBotR + 0.006, 0.055, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          <mesh position={[0, -0.3, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR, 0.078, 0.52, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          {/* Soft capacitive touchscreen dome */}
          <mesh position={[0, -0.58, 0]}>
            <sphereGeometry args={[0.078, 24, 24]} />
            <meshStandardMaterial color="#1c1e22" roughness={0.78} metalness={0.05} />
          </mesh>
        </group>
      ) : (
        <group position={[0, lowerTipEdgeY, 0]}>
          {/* Classic Tapered Ballpoint */}
          <mesh position={[0, -0.025, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR + 0.006, dim.lowerBotR + 0.006, 0.055, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          <mesh position={[0, -0.34, 0]} castShadow>
            <cylinderGeometry args={[dim.lowerBotR, 0.038, 0.6, 64]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          <mesh position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[dim.lowerBotR * 0.77, 0.008, 12, 48]} />
            <meshStandardMaterial color="#1c1916" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.66, 0]}>
            <cylinderGeometry args={[0.034, 0.022, 0.07, 24]} />
            <meshStandardMaterial color="#202020" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.7, 0]}>
            <sphereGeometry args={[0.022, 20, 20]} />
            <meshStandardMaterial color="#151515" metalness={0.92} roughness={0.18} />
          </mesh>
        </group>
      )}

      {/* Finial Cap & Jewelry Crown + Pocket Clip */}
      <group position={[0, finialBaseY, 0]}>
        <mesh position={[0, 0.04, 0]} castShadow>
          <cylinderGeometry args={[dim.upperTopR + 0.008, dim.upperTopR + 0.008, 0.08, 64]} />
          <meshStandardMaterial
            color={plating.color}
            metalness={plating.metalness}
            roughness={plating.roughness}
          />
        </mesh>

        <mesh position={[0, 0.17, 0]} castShadow>
          <cylinderGeometry args={[dim.finialTopR, dim.upperTopR, 0.2, 64]} />
          <meshStandardMaterial
            color={plating.color}
            metalness={plating.metalness}
            roughness={plating.roughness}
          />
        </mesh>

        {/* Crown Jewelry / Matte Cap Button */}
        {hasRubyCrown || hasSapphireCrown ? (
          <group position={[0, 0.27, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[dim.finialTopR * 0.86, 0.022, 16, 48]} />
              <meshStandardMaterial
                color={plating.color}
                metalness={plating.metalness}
                roughness={plating.roughness}
              />
            </mesh>
            <mesh position={[0, 0.015, 0]}>
              <sphereGeometry
                args={[dim.finialTopR * 0.72, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
              />
              <meshPhysicalMaterial
                color={hasSapphireCrown ? '#02537e' : '#851313'}
                metalness={0.14}
                roughness={0.06}
                clearcoat={1}
              />
            </mesh>
          </group>
        ) : (
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[dim.finialTopR * 0.96, dim.finialTopR, 0.07, 48]} />
            <meshStandardMaterial color="#181818" roughness={0.35} metalness={0.25} />
          </mesh>
        )}

        {/* Bolt Action Handle & Ball Knob */}
        {isBolt && (
          <group position={[0.19, 0.09, 0]} rotation={[0, 0, -Math.PI / 2 + 0.18]}>
            <mesh position={[0, 0.13, 0]} castShadow>
              <cylinderGeometry args={[0.026, 0.032, 0.28, 20]} />
              <meshStandardMaterial
                color={plating.color}
                metalness={plating.metalness}
                roughness={plating.roughness}
              />
            </mesh>
            <mesh position={[0, 0.29, 0]} castShadow>
              <sphereGeometry args={[0.058, 24, 24]} />
              <meshStandardMaterial
                color={plating.color}
                metalness={plating.metalness}
                roughness={plating.roughness}
              />
            </mesh>
          </group>
        )}

        {/* Pocket Clip with Optional Pavé Crystal Spine */}
        <group position={[0, 0.04, 0]}>
          <mesh position={[0, 0, dim.clipStandOffZ / 2 + dim.upperTopR * 0.45]} castShadow>
            <boxGeometry args={[0.078, 0.055, dim.clipStandOffZ - dim.upperTopR + 0.04]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          <mesh
            geometry={clipGeo}
            position={[0, -0.76, dim.clipStandOffZ]}
            rotation={[0, 0, Math.PI]}
            castShadow
          >
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
          {/* 10 Faceted Pavé Crystals Inlaid Down the Clip Spine (Photo 2!) */}
          {hasPaveCrystals &&
            CRYSTAL_CLIP_OFFSETS.map((cy, idx) => (
              <mesh
                key={idx}
                position={[0, cy, dim.clipStandOffZ + 0.02]}
                rotation={[Math.PI / 4, Math.PI / 4, 0]}
              >
                <octahedronGeometry args={[0.024, 0]} />
                <meshPhysicalMaterial
                  color="#ffffff"
                  roughness={0.03}
                  metalness={0.18}
                  clearcoat={1}
                  reflectivity={1}
                />
              </mesh>
            ))}
          <mesh position={[0, -1.48, dim.clipStandOffZ - 0.018]} castShadow>
            <sphereGeometry args={[0.032, 16, 16]} />
            <meshStandardMaterial
              color={plating.color}
              metalness={plating.metalness}
              roughness={plating.roughness}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function GiftBoxStage({ props }: { props: CustomPen3DProps }) {
  const showLidEngraving =
    props.engravingEnabled &&
    (props.engravingPlacement === 'box-lid' || props.engravingPlacement === 'both');

  const lidTexture = useMemo(
    () =>
      createWalnutBoxTexture(
        showLidEngraving
          ? {
              line1: props.engravingLine1 || 'Custom Engraving',
              line2: props.engravingLine2,
              font: props.engravingFont,
              fill: props.engravingFillId,
            }
          : undefined,
      ),
    [
      showLidEngraving,
      props.engravingLine1,
      props.engravingLine2,
      props.engravingFont,
      props.engravingFillId,
    ],
  );

  useEffect(() => () => lidTexture.dispose(), [lidTexture]);

  if (props.giftBoxId === 'velvet-sleeve') {
    return (
      <group position={[0, -0.34, 0]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[5.4, 0.2, 1.3]} />
          <meshStandardMaterial color="#1d2226" roughness={0.94} metalness={0.02} />
        </mesh>
        <mesh position={[0, 0.11, 0]} receiveShadow>
          <boxGeometry args={[5.05, 0.03, 0.92]} />
          <meshStandardMaterial color="#252b30" roughness={0.92} metalness={0.02} />
        </mesh>
      </group>
    );
  }

  const isDouble = props.giftBoxId === 'double-wood-box';
  const isWindow = props.giftBoxId === 'display-window-box';
  const boxWidth = isDouble ? 6.1 : 5.7;
  const boxDepth = isDouble ? 2.1 : 1.55;
  const wallT = 0.14;
  const baseH = 0.42;

  return (
    <group position={[0, -0.36, 0]}>
      <mesh position={[0, -0.06, 0]} receiveShadow castShadow>
        <boxGeometry args={[boxWidth, 0.26, boxDepth]} />
        <meshStandardMaterial color="#422a1a" roughness={0.52} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.06, boxDepth / 2 - wallT / 2]} castShadow receiveShadow>
        <boxGeometry args={[boxWidth, baseH, wallT]} />
        <meshStandardMaterial color="#472d1c" roughness={0.5} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.06, -boxDepth / 2 + wallT / 2]} castShadow receiveShadow>
        <boxGeometry args={[boxWidth, baseH, wallT]} />
        <meshStandardMaterial color="#472d1c" roughness={0.5} metalness={0.04} />
      </mesh>
      <mesh position={[-boxWidth / 2 + wallT / 2, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallT, baseH, boxDepth - wallT * 2]} />
        <meshStandardMaterial color="#472d1c" roughness={0.5} metalness={0.04} />
      </mesh>
      <mesh position={[boxWidth / 2 - wallT / 2, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallT, baseH, boxDepth - wallT * 2]} />
        <meshStandardMaterial color="#472d1c" roughness={0.5} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <boxGeometry args={[boxWidth - wallT * 2 - 0.02, 0.16, boxDepth - wallT * 2 - 0.02]} />
        <meshStandardMaterial color="#f3ede2" roughness={0.88} metalness={0.0} />
      </mesh>
      {[-boxWidth * 0.28, boxWidth * 0.28].map((hx) => (
        <mesh key={hx} position={[hx, 0.27, -boxDepth / 2 + 0.06]}>
          <boxGeometry args={[0.38, 0.05, 0.08]} />
          <meshStandardMaterial color="#d4af37" metalness={0.94} roughness={0.18} />
        </mesh>
      ))}
      <group position={[0, 0.27, -boxDepth / 2 + 0.05]} rotation={[-0.24, 0, 0]}>
        <mesh position={[0, boxDepth / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[boxWidth, boxDepth, 0.14]} />
          <meshStandardMaterial color="#462d1c" roughness={0.5} metalness={0.05} />
        </mesh>
        <mesh position={[0, boxDepth / 2, 0.075]}>
          <planeGeometry args={[boxWidth - 0.22, boxDepth - 0.22]} />
          <meshStandardMaterial map={lidTexture} roughness={0.46} metalness={0.04} />
        </mesh>
        {isWindow && (
          <mesh position={[0, boxDepth / 2, 0.09]}>
            <boxGeometry args={[boxWidth - 0.72, boxDepth - 0.56, 0.025]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.26}
              roughness={0.04}
              metalness={0.0}
              clearcoat={1}
            />
          </mesh>
        )}
      </group>
    </group>
  );
}

export default function CustomPen3DViewer(props: CustomPen3DProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  return (
    <div className="relative overflow-hidden border border-[#e2e2e2] bg-[#161616]">
      <div className="h-[340px] w-full sm:h-[370px]">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0.55, 2.55, 8.6], fov: 35, near: 0.1, far: 50 }}
        >
          <color attach="background" args={['#181c20']} />
          <ambientLight intensity={0.44} />
          <directionalLight
            position={[3.5, 6, 4.5]}
            intensity={1.75}
            color="#fff6e8"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-4.5, 2.5, -2.5]} intensity={0.8} color="#d0e5ff" />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.8}
              position={[0, 5.5, 2]}
              rotation={[Math.PI / 2.2, 0, 0]}
              scale={[11, 4, 1]}
              color="#fff9f0"
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[-5, 2, 3]}
              rotation={[0, Math.PI / 2.5, 0]}
              scale={[6, 4, 1]}
              color="#dceeff"
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              position={[5, 1.2, -2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 3, 1]}
              color="#ffebd0"
            />
          </Environment>

          <PenAssembly props={props} autoRotate={!reducedMotion} reducedMotion={reducedMotion} />
          <GiftBoxStage props={props} />

          <ContactShadows
            position={[0, -0.58, 0]}
            opacity={0.55}
            scale={10}
            blur={2.0}
            far={4}
          />

          <OrbitControls
            makeDefault
            target={[0, 0.05, 0]}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minDistance={2.2}
            maxDistance={11}
            maxPolarAngle={Math.PI / 2 + 0.12}
          />
        </Canvas>
      </div>
    </div>
  );
}
