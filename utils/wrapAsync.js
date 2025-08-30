function wrapAsync(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch(next);
  };
}
module.exports = wrapAsync;
// This utility function wraps async route handlers to catch errors and pass them to the next middleware.
// It is useful for avoiding repetitive try-catch blocks in each route handler.
