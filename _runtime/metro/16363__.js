// === Module 16363: ? ===

// Module 16363

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};