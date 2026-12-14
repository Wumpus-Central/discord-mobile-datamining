// === Module 16274: ? ===

// Module 16274

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};