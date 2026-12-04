// === Module 16015: ? ===

// Module 16015

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};