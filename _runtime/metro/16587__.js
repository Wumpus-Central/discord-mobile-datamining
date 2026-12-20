// === Module 16587: ? ===

// Module 16587

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};