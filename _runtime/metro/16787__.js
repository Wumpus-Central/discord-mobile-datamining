// _runtime/metro/16787__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
