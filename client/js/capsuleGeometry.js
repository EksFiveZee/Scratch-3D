THREE.CapsuleGeometry = function (radius = 1, length = 2, segments = 32, capSegments = 4) {
  const geometry = new THREE.BufferGeometry();
  const vertices = [];
  const indices = [];
  
  const TWOPI = Math.PI * 2;
  const segmentAngle = Math.PI / capSegments;
  
  // Helper to create a point on the capsule surface
  function createPoint(angleAround, angleAlong, zOffset) {
    const x = radius * Math.cos(angleAround) * Math.sin(angleAlong);
    const y = radius * Math.sin(angleAround) * Math.sin(angleAlong);
    const z = radius * Math.cos(angleAlong) + zOffset;
    return new THREE.Vector3(x, y, z);
  }
  
  // Top cap
  for (let i = 0; i <= capSegments; i++) {
    const phi = i * segmentAngle;
    for (let j = 0; j <= segments; j++) {
      const theta = j * TWOPI / segments;
      const vertex = createPoint(theta, phi, length / 2);
      vertices.push(vertex.x, vertex.y, vertex.z);
    }
  }
  
  // Bottom cap
  for (let i = 0; i <= capSegments; i++) {
    const phi = Math.PI / 2 + i * segmentAngle;
    for (let j = 0; j <= segments; j++) {
      const theta = j * TWOPI / segments;
      const vertex = createPoint(theta, phi, -length / 2);
      vertices.push(vertex.x, vertex.y, vertex.z);
    }
  }
  
  // Middle cylinder
  for (let i = 0; i <= segments; i++) {
    const theta = i * TWOPI / segments;
    const x = radius * Math.cos(theta);
    const y = radius * Math.sin(theta);
    vertices.push(x, y, length / 2);
    vertices.push(x, y, -length / 2);
  }
  
  // Generate indices for faces (simplified)
  const totalVerts = vertices.length / 3;
  for (let i = 0; i < totalVerts - 3; i += 3) {
    indices.push(i, i + 1, i + 2);
    indices.push(i + 1, i + 3, i + 2);
  }
  
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  if (indices.length > 0) {
    geometry.setIndex(indices);
  }
  geometry.computeVertexNormals();
  return geometry;
};
