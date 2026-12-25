// === Module 16728: ? ===

// Module 16728

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};