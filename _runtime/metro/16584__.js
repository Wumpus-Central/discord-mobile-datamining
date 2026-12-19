// === Module 16584: ? ===

// Module 16584

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};