// === Module 16727: ? ===

// Module 16727

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};