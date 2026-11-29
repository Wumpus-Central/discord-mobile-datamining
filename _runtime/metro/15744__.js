// _runtime/metro/15744__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
