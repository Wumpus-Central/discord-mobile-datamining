// === Module 16736: ? ===

// Module 16736

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};