// === Module 16350: ? ===

// Module 16350

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};