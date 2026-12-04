// _runtime/metro/16015__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
