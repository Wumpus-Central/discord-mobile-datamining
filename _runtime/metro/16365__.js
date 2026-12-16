// _runtime/metro/16365__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
