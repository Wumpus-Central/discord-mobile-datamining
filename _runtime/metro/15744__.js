// === Module 15744: ? ===

// Module 15744

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};