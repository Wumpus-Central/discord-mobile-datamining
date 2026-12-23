// === Module 16715: ? ===

// Module 16715

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};