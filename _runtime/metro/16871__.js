// === Module 16871: ? ===

// Module 16871

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};