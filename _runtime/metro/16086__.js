// === Module 16086: ? ===

// Module 16086

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};