// === Module 16527: ? ===

// Module 16527

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};