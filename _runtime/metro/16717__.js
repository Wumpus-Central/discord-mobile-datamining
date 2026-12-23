// _runtime/metro/16717__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
