// 3D simplex noise, after Stefan Gustavson's public-domain version.
// createNoise3D() returns noise(x, y, z): smooth values in roughly [-1, 1].

const GRAD = [1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1];
const F3 = 1 / 3;
const G3 = 1 / 6;

export function createNoise3D(random = Math.random) {
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  const perm = new Uint8Array(512);
  const grad = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    grad[i] = (perm[i] % 12) * 3;
  }

  function corner(x, y, z, g) {
    let t = 0.6 - x * x - y * y - z * z;
    if (t < 0) return 0;
    t *= t;
    return t * t * (GRAD[g] * x + GRAD[g + 1] * y + GRAD[g + 2] * z);
  }

  return function noise(x, y, z) {
    const s = (x + y + z) * F3;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const k = Math.floor(z + s);
    const t = (i + j + k) * G3;
    const x0 = x - i + t;
    const y0 = y - j + t;
    const z0 = z - k + t;

    // which of the six tetrahedra in this cube we're in
    let i1 = 0, j1 = 0, k1 = 0, i2 = 0, j2 = 0, k2 = 0;
    if (x0 >= y0) {
      i1 = y0 >= z0 || x0 >= z0 ? 1 : 0;
      k1 = 1 - i1;
      i2 = 1;
      j2 = y0 >= z0 ? 1 : 0;
      k2 = 1 - j2;
    } else {
      j1 = y0 >= z0 ? 1 : 0;
      k1 = 1 - j1;
      j2 = 1;
      i2 = x0 >= z0 ? 1 : 0;
      k2 = 1 - i2;
    }

    const ii = i & 255;
    const jj = j & 255;
    const kk = k & 255;
    return (
      32 *
      (corner(x0, y0, z0, grad[ii + perm[jj + perm[kk]]]) +
        corner(x0 - i1 + G3, y0 - j1 + G3, z0 - k1 + G3, grad[ii + i1 + perm[jj + j1 + perm[kk + k1]]]) +
        corner(x0 - i2 + 2 * G3, y0 - j2 + 2 * G3, z0 - k2 + 2 * G3, grad[ii + i2 + perm[jj + j2 + perm[kk + k2]]]) +
        corner(x0 - 1 + 3 * G3, y0 - 1 + 3 * G3, z0 - 1 + 3 * G3, grad[ii + 1 + perm[jj + 1 + perm[kk + 1]]]))
    );
  };
}
