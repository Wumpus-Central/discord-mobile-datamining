// _runtime/metro/16871__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
