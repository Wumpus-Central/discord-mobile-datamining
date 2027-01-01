// === Module 16885: ? ===

// Module 16885

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};