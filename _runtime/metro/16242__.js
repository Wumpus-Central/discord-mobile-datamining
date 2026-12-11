// === Module 16242: ? ===

// Module 16242

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};