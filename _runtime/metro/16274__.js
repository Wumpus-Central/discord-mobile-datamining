// _runtime/metro/16274__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
