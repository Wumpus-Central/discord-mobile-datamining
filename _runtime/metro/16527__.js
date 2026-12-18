// _runtime/metro/16527__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
