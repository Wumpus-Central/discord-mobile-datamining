// === Module 16717: ? ===

// Module 16717

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};