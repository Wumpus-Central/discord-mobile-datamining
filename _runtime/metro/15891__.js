// _runtime/metro/15891__.js

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
