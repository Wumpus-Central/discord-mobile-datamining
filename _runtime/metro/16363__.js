// _runtime/metro/16363__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
