// === Module 7174: id ===

// Module 7174 (id)
let c0 = 0;

export () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
}