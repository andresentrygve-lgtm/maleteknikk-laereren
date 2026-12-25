// Komprimerer bilder i nettleseren før de sendes (lavere kostnad og raskere).
// Claude trenger ikke mer enn ca. 1568 px på lengste side.
export async function compressFile(file, { maxSide = 1568, quality = 0.8 } = {}) {
  const img = await loadImage(file);
  return compressImage(img, { maxSide, quality });
}

export function compressImage(img, { maxSide = 1568, quality = 0.8, rotate = 0 } = {}) {
  const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height;
  const k = Math.min(1, maxSide / Math.max(w0, h0));
  let w = Math.round(w0 * k), h = Math.round(h0 * k);
  const rot = ((rotate % 360) + 360) % 360;
  const cv = document.createElement("canvas");
  cv.width = rot % 180 ? h : w; cv.height = rot % 180 ? w : h;
  const c = cv.getContext("2d");
  c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height);
  c.translate(cv.width / 2, cv.height / 2);
  c.rotate((rot * Math.PI) / 180);
  // Litt mer kontrast hjelper på blyant/penn på papir
  c.filter = "contrast(1.15) saturate(0.6)";
  c.drawImage(img, -w / 2, -h / 2, w, h);
  const dataUrl = cv.toDataURL("image/jpeg", quality);
  return { dataUrl, data: dataUrl.split(",")[1], mediaType: "image/jpeg", w: cv.width, h: cv.height, source: img };
}

export function loadImage(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Kunne ikke lese bildet")); };
    img.src = url;
  });
}

// Omtrentlig antall bildetokens (Claude: ca. bredde × høyde / 750)
export const imageTokens = (imgs) => imgs.reduce((s, i) => s + Math.ceil((i.w * i.h) / 750), 0);
