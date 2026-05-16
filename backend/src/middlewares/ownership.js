/**
 * ownership.js — Resource Ownership Verification Factory
 *
 * Returns middleware that checks the resource referenced by req.params[paramName]
 * belongs to the logged-in user. Admins bypass the check (they can access any
 * resource).
 *
 * The middleware also:
 *   1. Validates the ObjectId format (no separate validateObjectId needed when
 *      using ownership)
 *   2. Fetches the resource from the database
 *   3. Attaches it to req[attachAs] so the controller doesn't refetch
 *
 * Usage in Phase 2 routes:
 *   router.get('/:id',
 *     auth,
 *     ownership(Expense),                          // fetch expense, check owner
 *     expenseController.getOne                      // gets req.resource for free
 *   );
 *
 *   router.put('/:expenseId',
 *     auth,
 *     ownership(Expense, 'expenseId', 'expense'),  // custom param + attach name
 *     expenseController.update                      // gets req.expense
 *   );
 *
 * The brief explicitly requires owner-based checks (Backend Rule 17, 18, 19;
 * Security Req 15; viva question: "How do you prevent one user from editing
 * another user's expense?")
 */

const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const ownership = (Model, paramName = 'id', attachAs = 'resource') => {
  return asyncHandler(async (req, res, next) => {
    const resourceId = req.params[paramName];

    // 1. Validate ObjectId format before hitting MongoDB
    if (!mongoose.Types.ObjectId.isValid(resourceId)) {
      throw new ApiError(400, `Invalid ${paramName}: "${resourceId}" is not a valid ID`);
    }

    // 2. Fetch the resource
    const resource = await Model.findById(resourceId);
    if (!resource) {
      throw new ApiError(404, `${Model.modelName} not found`);
    }

    // 3. Ownership check — admins bypass, owners pass
    const isAdmin = req.user.role === 'admin';
    const ownerId = resource.userId?.toString();
    const userId = req.user._id.toString();
    const isOwner = ownerId === userId;

    if (!isOwner && !isAdmin) {
      throw new ApiError(
        403,
        `Forbidden: this ${Model.modelName.toLowerCase()} belongs to another user`
      );
    }

    // 4. Attach resource to req for the controller
    req[attachAs] = resource;
    next();
  });
};

module.exports = ownership;