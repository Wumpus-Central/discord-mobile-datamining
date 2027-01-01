// _runtime/metro/16885__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
