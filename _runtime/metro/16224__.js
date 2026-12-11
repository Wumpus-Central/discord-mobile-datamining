// === Module 16224: ? ===

// Module 16224

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};