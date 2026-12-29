// === Module 16787: ? ===

// Module 16787

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};