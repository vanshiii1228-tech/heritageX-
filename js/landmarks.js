/**
 * heritageX - 3D Miniature Procedural Heritage Landmarks
 * Creates high-detail isometric 3D architectural models for historical spaces on the spiral board.
 */

export function createLandmark3DModel(type, THREE, themeColor = '#D4AF37') {
  const group = new THREE.Group();

  // Common materials
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xFFD54F, metalness: 0.8, roughness: 0.2 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8D6E63, roughness: 0.8 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ color: 0xD7CCC8, roughness: 0.7 });
  const redSandstoneMat = new THREE.MeshStandardMaterial({ color: 0xBF360C, roughness: 0.6 });
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xF5F5F5, roughness: 0.2 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x3E2723, roughness: 0.9 });
  const forestMat = new THREE.MeshStandardMaterial({ color: 0x2E7D32, roughness: 0.8 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x0288D1, metalness: 0.5, roughness: 0.3 });

  // Base platform disk for all landmarks
  const platformGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.3, 16);
  const platformMat = new THREE.MeshStandardMaterial({ color: 0x2A1B14, roughness: 0.5 });
  const platform = new THREE.Mesh(platformGeo, platformMat);
  platform.position.y = 0.15;
  platform.receiveShadow = true;
  group.add(platform);

  // Golden accent ring around platform
  const ringGeo = new THREE.TorusGeometry(1.7, 0.08, 8, 32);
  const ringMesh = new THREE.Mesh(ringGeo, goldMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.3;
  group.add(ringMesh);

  switch (type) {
    case 'ajanta_caves': // Ajanta & Ellora Rock-Cut Caves
      {
        // Basalt Cliff Face
        const cliff = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 1.2), darkStoneMat);
        cliff.position.set(0, 1.1, -0.4);
        cliff.castShadow = true;
        group.add(cliff);

        // Cave Arch Entrance
        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 8, 16, Math.PI), goldMat);
        arch.position.set(0, 1.2, 0.21);
        group.add(arch);

        // Pillars framing entrance
        [-0.7, 0.7].forEach(x => {
          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.2, 8), stoneMat);
          pillar.position.set(x, 0.9, 0.2);
          group.add(pillar);
        });

        // Carved Stupa inside
        const stupa = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), sandstoneMat);
        stupa.position.set(0, 0.8, 0.0);
        group.add(stupa);
      }
      break;

    case 'konark_temple': // Sun Temple at Konark
      {
        // Chariot Platform
        const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.4, 2.0), redSandstoneMat);
        base.position.set(0, 0.5, 0);
        base.castShadow = true;
        group.add(base);

        // Main Vimana Spire
        const tower = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 8), redSandstoneMat);
        tower.position.set(0, 1.8, -0.2);
        tower.castShadow = true;
        group.add(tower);

        // Golden Kalash Capstone
        const kalash = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 12), goldMat);
        kalash.position.set(0, 3.0, -0.2);
        group.add(kalash);

        // 4 Carved Chariot Wheels
        [-1.15, 1.15].forEach(x => {
          [-0.6, 0.6].forEach(z => {
            const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.06, 8, 16), goldMat);
            wheel.position.set(x, 0.4, z);
            wheel.rotation.y = Math.PI / 2;
            group.add(wheel);
          });
        });
      }
      break;

    case 'hampi_monuments': // Hampi Vijayanagara Stone Chariot & Temple
      {
        // Granite Platform Base
        const platform = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.35, 2.2), stoneMat);
        platform.position.set(0, 0.47, 0);
        group.add(platform);

        // Monolithic Stone Chariot Sanctum
        const chariotBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.2), sandstoneMat);
        chariotBody.position.set(0, 1.25, 0);
        chariotBody.castShadow = true;
        group.add(chariotBody);

        // Chariot Dome Top
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 12), goldMat);
        dome.position.set(0, 2.1, 0);
        group.add(dome);

        // Stone Wheels
        [-0.75, 0.75].forEach(x => {
          [-0.5, 0.5].forEach(z => {
            const w = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.1, 12), darkStoneMat);
            w.position.set(x, 0.5, z);
            w.rotation.z = Math.PI / 2;
            group.add(w);
          });
        });
      }
      break;

    case 'taj_mahal': // Taj Mahal Marble Mausoleum
      {
        // White Marble Terrace Plinth
        const terrace = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.35, 2.2), marbleMat);
        terrace.position.set(0, 0.47, 0);
        terrace.castShadow = true;
        group.add(terrace);

        // Main Tomb Structure
        const tomb = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 1.3), marbleMat);
        tomb.position.set(0, 1.2, 0);
        tomb.castShadow = true;
        group.add(tomb);

        // Great Central Onion Dome
        const mainDome = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), marbleMat);
        mainDome.position.set(0, 2.15, 0);
        group.add(mainDome);

        // Golden Finial Spire
        const finial = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 8), goldMat);
        finial.position.set(0, 2.85, 0);
        group.add(finial);

        // 4 Corner Minarets
        [-0.95, 0.95].forEach(x => {
          [-0.95, 0.95].forEach(z => {
            const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.2, 12), marbleMat);
            minaret.position.set(x, 1.4, z);
            minaret.castShadow = true;
            group.add(minaret);

            const domeCap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), goldMat);
            domeCap.position.set(x, 2.55, z);
            group.add(domeCap);
          });
        });
      }
      break;

    case 'western_ghats': // Western Ghats Mountain Range & Forest
    default:
      {
        // Mountain Peaks
        const peak1 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.8, 6), forestMat);
        peak1.position.set(-0.4, 1.2, -0.2);
        peak1.castShadow = true;

        const peak2 = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.4, 6), forestMat);
        peak2.position.set(0.5, 1.0, 0.2);
        peak2.castShadow = true;
        group.add(peak1, peak2);

        // Waterfall Stream
        const stream = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.2, 0.08), cyanMat);
        stream.position.set(-0.2, 0.9, 0.35);
        stream.rotation.x = Math.PI / 8;
        group.add(stream);

        // Flora Accent Trees
        [-0.8, 0.8].forEach(x => {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.6, 6), darkStoneMat);
          trunk.position.set(x, 0.6, 0.5);
          const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 8), forestMat);
          leaves.position.set(x, 0.95, 0.5);
          group.add(trunk, leaves);
        });
      }
      break;
  }

  group.scale.set(0.85, 0.85, 0.85);

  return group;
}
