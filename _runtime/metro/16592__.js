// === Module 16592: ? ===

// Module 16592

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};