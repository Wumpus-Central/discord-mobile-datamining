// === Module 15946: ? ===

// Module 15946

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};