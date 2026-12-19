// _runtime/metro/16584__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
