// _runtime/metro/16142__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
