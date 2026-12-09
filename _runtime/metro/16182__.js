// === Module 16182: ? ===

// Module 16182

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};