// === Module 16850: ? ===

// Module 16850

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};