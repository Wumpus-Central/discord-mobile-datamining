// === Module 16890: ? ===

// Module 16890

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};