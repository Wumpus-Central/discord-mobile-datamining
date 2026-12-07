// === Module 16142: ? ===

// Module 16142

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};