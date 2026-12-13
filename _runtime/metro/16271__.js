// === Module 16271: ? ===

// Module 16271

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};