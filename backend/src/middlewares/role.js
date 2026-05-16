/**
 * role.js — Role-Based Authorization Middleware
 *
 * Factory function that returns a middleware checking if req.user.role is in
 * the allowed list. Always used AFTER auth middleware (which sets req.user).
 *
 * Usage:
 *   router.get('/admin/users', auth, role('admin'), adminController.list);
 *   router.get('/profile',     auth, role('user', 'admin'), userController.me);
 *
 * The brief explicitly requires backend role checking — frontend hiding of
 * admin pages is NOT a security measure (Section 7, Section 11 rule 21).
 * This middleware is the file that satisfies the role-protection requirement.
 */

const ApiError = require('../utils/ApiError');

const role = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      // Defensive — auth should have run first
      return next(new ApiError(401, 'Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Forbidden: this resource requires ${allowedRoles.join(' or ')} role`
        )
      );
    }

    next();
  };
};

module.exports = role;