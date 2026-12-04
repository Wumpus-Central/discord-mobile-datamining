// === Module 16014: ? ===

// Module 16014

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};