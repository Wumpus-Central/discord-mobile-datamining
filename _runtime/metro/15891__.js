// === Module 15891: ? ===

// Module 15891

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};