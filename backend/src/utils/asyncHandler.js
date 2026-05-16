/**
 * asyncHandler.js — Async Error Forwarder
 *
 * Express does NOT automatically catch errors thrown inside async functions.
 * Without this wrapper, every async controller would need a manual try/catch
 * just to call next(err). This utility removes that boilerplate.
 *
 * How it works:
 *   - Takes an async function (a controller)
 *   - Wraps it in Promise.resolve(...).catch(next)
 *   - If the controller throws or rejects, the error goes to errorHandler
 *
 * Usage:
 *   const getWallet = asyncHandler(async (req, res) => {
 *     const wallet = await Wallet.findOne({ userId: req.user.id });
 *     if (!wallet) throw new ApiError(404, 'Wallet not found');
 *     return new ApiResponse(200, wallet).send(res);
 *   });
 */

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;