// _runtime/metro/16270__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
