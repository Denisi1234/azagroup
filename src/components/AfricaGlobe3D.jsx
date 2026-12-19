import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { feature } from 'topojson-client';
import countriesAtlas from 'world-atlas/countries-110m.json';

const DEG2RAD = Math.PI / 180;
const GLOBE_RADIUS = 2.15;

export const AFRICA_HUBS = [
  {
    id: 'dar',
    city: 'Dar es Salaam HQ',
    desc: 'Skycity Mall — Software, Aza Akaunting & Enterprise IT Hub',
    lat: -6.7924,
    lon: 39.2083,
    hq: true
  },
  {
    id: 'dodoma',
    city: 'Dodoma',
    desc: 'Public Sector Networks & Institutional Systems',
    lat: -6.163,
    lon: 35.7516,
    hq: false
  },
  {
    id: 'arusha',
    city: 'Arusha',
    desc: 'Hospitality & Fastnetstays East Africa Network',
    lat: -3.3869,
    lon: 36.683,
    hq: false
  },
  {
    id: 'mwanza',
    city: 'Mwanza',
    desc: 'Lake Zone Commercial Accounting & Cloud Support',
    lat: -2.5164,
    lon: 32.9175,
    hq: false
  },
  {
    id: 'zanzibar',
    city: 'Zanzibar',
    desc: 'Tourism & Verified Accommodation Bookings',
    lat: -6.1659,
    lon: 39.2026,
    hq: false
  },
  {
    id: 'nairobi',
    city: 'Nairobi',
    desc: 'Regional East Africa Technology Corridor',
    lat: -1.2921,
    lon: 36.8219,
    hq: false
  },
  {
    id: 'kampala',
    city: 'Kampala',
    desc: 'Cross-Border Software & Analytics Delivery',
    lat: 0.3476,
    lon: 32.5825,
    hq: false
  },
  {
    id: 'kigali',
    city: 'Kigali',
    desc: 'East African Digital Infrastructure Reach',
    lat: -1.9441,
    lon: 30.0619,
    hq: false
  },
  {
    id: 'johannesburg',
    city: 'Johannesburg',
    desc: 'Southern Africa Connectivity & Enterprise Trade',
    lat: -26.2041,
    lon: 28.0473,
    hq: false
  },
  {
    id: 'lagos',
    city: 'Lagos',
    desc: 'Pan-African Fintech & Digital Ecosystem',
    lat: 6.5244,
    lon: 3.3792,
    hq: false
  }
];

// Iso numeric codes for African nations in world-atlas countries-110m
const AFRICA_IDS = new Set([
  '012', '024', '072', '108', '120', '132', '140', '148', '174', '178', '180',
  '204', '226', '231', '232', '262', '266', '270', '288', '324', '384', '404',
  '426', '430', '434', '450', '454', '466', '478', '480', '504', '508', '516',
  '562', '566', '624', '646', '678', '686', '694', '706', '710', '716', '728',
  '729', '732', '748', '768', '788', '800', '818', '834', '854', '894'
]);

const TANZANIA_ID = '834';

function latLonToVector3(lat, lon, radius = GLOBE_RADIUS) {
  const phi = (90 - lat) * DEG2RAD;
  const theta = lon * DEG2RAD;
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.cos(theta)
  );
}

function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi || 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function buildPolygonEntries(geoFeatures) {
  const entries = [];
  for (const feat of geoFeatures) {
    const geom = feat.geometry;
    if (!geom) continue;
    const polys =
      geom.type === 'Polygon'
        ? [geom.coordinates]
        : geom.type === 'MultiPolygon'
          ? geom.coordinates
          : [];
    const id = String(feat.id ?? '').padStart(3, '0');
    const isAfrica = AFRICA_IDS.has(id);
    const isTanzania = id === TANZANIA_ID;

    for (const poly of polys) {
      const outer = poly[0];
      if (!outer || outer.length < 3) continue;
      let minLon = 180;
      let maxLon = -180;
      let minLat = 90;
      let maxLat = -90;
      for (const [lon, lat] of outer) {
        if (lon < minLon) minLon = lon;
        if (lon > maxLon) maxLon = lon;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      }
      entries.push({ poly, outer, minLon, maxLon, minLat, maxLat, isAfrica, isTanzania });
    }
  }
  return entries;
}

function isLandPoint(lon, lat, entries) {
  for (const item of entries) {
    if (lon < item.minLon || lon > item.maxLon || lat < item.minLat || lat > item.maxLat) {
      continue;
    }
    if (!pointInRing(lon, lat, item.outer)) continue;
    let inHole = false;
    for (let h = 1; h < item.poly.length; h++) {
      if (pointInRing(lon, lat, item.poly[h])) {
        inHole = true;
        break;
      }
    }
    if (!inHole) return item;
  }
  return null;
}

function addSubdividedRingVertices(ring, radius, outPositions) {
  const maxStepDeg = 2.5;
  for (let i = 0; i < ring.length - 1; i++) {
    const [lon1, lat1] = ring[i];
    const [lon2, lat2] = ring[i + 1];
    const dLon = lon2 - lon1;
    const dLat = lat2 - lat1;
    const dist = Math.hypot(dLon, dLat);
    const steps = Math.max(1, Math.ceil(dist / maxStepDeg));
    for (let s = 0; s < steps; s++) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const p0 = latLonToVector3(lat1 + dLat * t0, lon1 + dLon * t0, radius);
      const p1 = latLonToVector3(lat1 + dLat * t1, lon1 + dLon * t1, radius);
      outPositions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
    }
  }
}

export function AfricaGlobe3D() {
  const mountRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglReady(false);
      return undefined;
    }

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 580;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.08, 6.2);

    // Subtle Studio Lighting for real 3D shading
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x0ba4db, 0.45);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
    globeGroup.rotation.order = 'XYZ';
    // Start facing Europe -> pan smoothly to East Africa / Tanzania
    let currentLat = 38;
    let currentLon = 8;
    let targetLat = -3.5;
    let targetLon = 34.5;
    globeGroup.rotation.x = currentLat * DEG2RAD;
    globeGroup.rotation.y = -currentLon * DEG2RAD;
    scene.add(globeGroup);

    // 1. Translucent 3D Mint-Green Ocean Sphere matching #F1FEF4 hero
    const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 48, 48);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0xecfdf2,
      emissive: 0xeafcf0,
      emissiveIntensity: 0.55,
      specular: 0xffffff,
      shininess: 14,
      transparent: true,
      opacity: 0.9
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphereMesh);

    // Outer 3D Atmosphere Ring
    const atmosGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.008, GLOBE_RADIUS * 1.028, 96);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0xcbf5d7,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const atmosRing = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosRing);

    // 2. Latitude / Longitude Graticule Lines
    const gratPositions = [];
    for (let lat = -60; lat <= 60; lat += 20) {
      for (let lon = -180; lon < 180; lon += 6) {
        const p0 = latLonToVector3(lat, lon, GLOBE_RADIUS + 0.004);
        const p1 = latLonToVector3(lat, lon + 6, GLOBE_RADIUS + 0.004);
        gratPositions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
      }
    }
    for (let lon = -180; lon < 180; lon += 20) {
      for (let lat = -84; lat < 84; lat += 6) {
        const p0 = latLonToVector3(lat, lon, GLOBE_RADIUS + 0.004);
        const p1 = latLonToVector3(lat + 6, lon, GLOBE_RADIUS + 0.004);
        gratPositions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
      }
    }
    const gratGeo = new THREE.BufferGeometry();
    gratGeo.setAttribute('position', new THREE.Float32BufferAttribute(gratPositions, 3));
    const gratMat = new THREE.LineBasicMaterial({
      color: 0xb2f2c4,
      transparent: true,
      opacity: 0.35
    });
    globeGroup.add(new THREE.LineSegments(gratGeo, gratMat));

    // 3. Real World & Africa Country Outlines from world-atlas TopoJSON
    const geo = feature(countriesAtlas, countriesAtlas.objects.countries);
    const entries = buildPolygonEntries(geo.features);

    const worldBorderPos = [];
    const africaBorderPos = [];
    const tzBorderPos = [];

    for (const entry of entries) {
      const targetArr = entry.isTanzania
        ? tzBorderPos
        : entry.isAfrica
          ? africaBorderPos
          : worldBorderPos;
      const radiusOffset = entry.isTanzania ? 0.015 : entry.isAfrica ? 0.011 : 0.008;
      addSubdividedRingVertices(entry.outer, GLOBE_RADIUS + radiusOffset, targetArr);
    }

    const makeLines = (positions, color, opacity) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      return new THREE.LineSegments(g, m);
    };

    globeGroup.add(makeLines(worldBorderPos, 0x8be2a6, 0.55));
    globeGroup.add(makeLines(africaBorderPos, 0x3bb75e, 0.92));
    globeGroup.add(makeLines(tzBorderPos, 0x0ba4db, 1.0));

    // 4. Real 3D Continent Dot Matrix (surface grid filtered by real countries)
    const worldDots = [];
    const africaDots = [];
    const tzDots = [];
    for (let lat = -58; lat <= 74; lat += 2.8) {
      const latFactor = Math.max(0.28, Math.cos(lat * DEG2RAD));
      const lonStep = 2.8 / latFactor;
      for (let lon = -180; lon < 180; lon += lonStep) {
        const hit = isLandPoint(lon, lat, entries);
        if (!hit) continue;
        const p = latLonToVector3(
          lat,
          lon,
          GLOBE_RADIUS + (hit.isTanzania ? 0.018 : hit.isAfrica ? 0.012 : 0.007)
        );
        if (hit.isTanzania) {
          tzDots.push(p.x, p.y, p.z);
        } else if (hit.isAfrica) {
          africaDots.push(p.x, p.y, p.z);
        } else {
          worldDots.push(p.x, p.y, p.z);
        }
      }
    }

    const makePoints = (positions, color, size, opacity) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const m = new THREE.PointsMaterial({ color, size, transparent: true, opacity });
      return new THREE.Points(g, m);
    };

    globeGroup.add(makePoints(worldDots, 0x9ce8b3, 0.022, 0.6));
    globeGroup.add(makePoints(africaDots, 0x3bb75e, 0.032, 0.85));
    globeGroup.add(makePoints(tzDots, 0x0ba4db, 0.042, 0.95));

    // 5. Real 3D Great-Circle Arcs from Dar es Salaam HQ to Hubs
    const darHub = AFRICA_HUBS[0];
    const darVec = latLonToVector3(darHub.lat, darHub.lon, GLOBE_RADIUS + 0.022);
    const arcPulses = [];

    AFRICA_HUBS.slice(1).forEach((hub, idx) => {
      const destVec = latLonToVector3(hub.lat, hub.lon, GLOBE_RADIUS + 0.022);
      const mid = darVec.clone().add(destVec).multiplyScalar(0.5);
      const chordDist = darVec.distanceTo(destVec);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.14 + chordDist * 0.24);

      const curve = new THREE.QuadraticBezierCurve3(darVec, mid, destVec);
      const arcPoints = curve.getPoints(36);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      const arcMat = new THREE.LineBasicMaterial({
        color: idx < 4 ? 0x0ba4db : 0x3bb75e,
        transparent: true,
        opacity: 0.45
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      // Animated data packet traveling along the 3D arc
      const packetGeo = new THREE.SphereGeometry(0.024, 10, 10);
      const packetMat = new THREE.MeshBasicMaterial({
        color: idx < 4 ? 0x0ba4db : 0x3bb75e
      });
      const packet = new THREE.Mesh(packetGeo, packetMat);
      globeGroup.add(packet);
      arcPulses.push({ curve, packet, offset: idx * 0.17 });
    });

    // 6. Real 3D Surface Pins
    const pinObjects = AFRICA_HUBS.map((hub) => {
      const pos = latLonToVector3(hub.lat, hub.lon, GLOBE_RADIUS + 0.028);
      const pinGroup = new THREE.Group();
      pinGroup.position.copy(pos);
      pinGroup.lookAt(pos.clone().multiplyScalar(2));

      const baseGeo = new THREE.CircleGeometry(hub.hq ? 0.075 : 0.052, 24);
      const baseMat = new THREE.MeshBasicMaterial({
        color: hub.hq ? 0x011b33 : 0xffffff,
        side: THREE.DoubleSide
      });
      const base = new THREE.Mesh(baseGeo, baseMat);
      pinGroup.add(base);

      const dotGeo = new THREE.CircleGeometry(hub.hq ? 0.036 : 0.028, 20);
      const dotMat = new THREE.MeshBasicMaterial({
        color: hub.hq ? 0x0ba4db : 0x3bb75e,
        side: THREE.DoubleSide
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.z = 0.004;
      pinGroup.add(dot);

      let pulseRing = null;
      if (hub.hq) {
        const ringGeo = new THREE.RingGeometry(0.085, 0.11, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x3bb75e,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide
        });
        pulseRing = new THREE.Mesh(ringGeo, ringMat);
        pulseRing.position.z = 0.002;
        pinGroup.add(pulseRing);
      }

      globeGroup.add(pinGroup);
      return { hub, pinGroup, pulseRing };
    });

    // Paystack-inspired multi-stop camera pan (Europe -> West Africa -> East Africa/Tanzania)
    const tPan1 = setTimeout(() => {
      targetLat = 12;
      targetLon = 10;
    }, 900);
    const tPan2 = setTimeout(() => {
      targetLat = -4.2;
      targetLon = 34.8;
    }, 2300);

    // Interactive Drag-to-Rotate on 3D Canvas
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetLon -= dx * 0.25;
      targetLat = Math.max(-55, Math.min(55, targetLat + dy * 0.22));
    };

    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Render Loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Gentle breathing idle sway around Tanzania when not dragging
      const idleOffsetLon = isDragging ? 0 : Math.sin(elapsed * 0.35) * 3.2;
      const idleOffsetLat = isDragging ? 0 : Math.cos(elapsed * 0.28) * 1.4;

      currentLat += (targetLat + idleOffsetLat - currentLat) * 0.045;
      currentLon += (targetLon + idleOffsetLon - currentLon) * 0.045;

      globeGroup.rotation.x = currentLat * DEG2RAD;
      globeGroup.rotation.y = -currentLon * DEG2RAD;

      // Animate data packets along 3D arcs
      arcPulses.forEach(({ curve, packet, offset }) => {
        const t = (elapsed * 0.32 + offset) % 1;
        curve.getPointAt(t, packet.position);
      });

      // Pulse Dar es Salaam HQ ring
      const hqPin = pinObjects[0];
      if (hqPin && hqPin.pulseRing) {
        const s = 1 + ((elapsed * 0.9) % 1) * 1.1;
        hqPin.pulseRing.scale.set(s, s, 1);
        hqPin.pulseRing.material.opacity = Math.max(0, 0.75 - ((elapsed * 0.9) % 1) * 0.75);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(tPan1);
      clearTimeout(tPan2);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  if (!webglReady) {
    return null;
  }

  return (
    <div className="c-hero__globe-wrap" aria-label="Interactive 3D Africa and Global Operations Map">
      <div ref={mountRef} className="c-hero__globe-canvas" />
    </div>
  );
}
