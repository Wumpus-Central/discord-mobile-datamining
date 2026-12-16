// === Module 16365: ? ===

// Module 16365

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};