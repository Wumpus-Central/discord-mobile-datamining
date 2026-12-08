// _runtime/metro/16155__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
