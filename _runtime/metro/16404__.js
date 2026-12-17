// === Module 16404: ? ===

// Module 16404

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};