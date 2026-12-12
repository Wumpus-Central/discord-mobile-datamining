// === Module 16270: ? ===

// Module 16270

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};