// === Module 16155: ? ===

// Module 16155

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};