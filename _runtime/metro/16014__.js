// _runtime/metro/16014__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
