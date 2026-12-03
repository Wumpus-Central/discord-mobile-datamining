// _runtime/metro/15946__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
