// _runtime/metro/16224__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
