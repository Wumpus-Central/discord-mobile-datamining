// _runtime/metro/16242__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
