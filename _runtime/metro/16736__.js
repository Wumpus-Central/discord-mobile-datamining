// _runtime/metro/16736__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
