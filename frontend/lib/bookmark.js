export function bookmark(p, saved) {
  return (
    '<button class="mark" data-save="' +
    p.i +
    '" aria-label="Save ' +
    p.name +
    '" aria-pressed="' +
    saved.has(p.i) +
    '">' +
    (saved.has(p.i) ? "♥" : "♡") +
    "</button>"
  );
}
