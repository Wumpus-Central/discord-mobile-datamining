// _runtime/metro/16890__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
