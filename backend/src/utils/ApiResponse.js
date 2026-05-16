/**
 * ApiResponse.js — Consistent Success Response Wrapper
 *
 * Every successful API response in Inspec-Taar follows the same shape:
 *   {
 *     success: true,
 *     message: "Human-readable description",
 *     data:    <the actual payload>
 *   }
 *
 * This consistency matters because:
 *   - The frontend can use a single response interceptor
 *   - The viva will ask "what is your API response format?"
 *   - The brief explicitly requires consistent response structure (NFR 13)
 *
 * Usage in a controller:
 *   return new ApiResponse(200, walletData, 'Wallet retrieved').send(res);
 */

class ApiResponse {
  constructor(statusCode, data = null, message = 'Success') {
    this.statusCode = statusCode;
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
  }

  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }
}

module.exports = ApiResponse;