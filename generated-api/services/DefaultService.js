/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Compute reliability index
* Computes and returns the reliability index for a user based on their transaction history within a 6-month scoring window.  The scoring window extends 6 calendar months back from the `from` date. Example: `from=2026-02-20` → window is `2025-09-01` to `2026-02-20`. 
*
* userId String 
* from date End date of the scoring window (YYYY-MM-DD). The window extends 6 months back.
* returns ReliabilityResponse
* */
const apiUsersUserIdReliabilityGET = ({ userId, from }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        userId,
        from,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Transaction update stream (SSE)
* Server-Sent Events stream that delivers real-time transaction updates.  The stream sends a pre-scripted sequence of events over ~30 seconds, then closes. Events include: - `TRANSACTION_ADDED` — New transaction created - `TRANSACTION_UPDATED` — Existing transaction modified - `TRANSACTION_DELETED` — Transaction removed  Each event has an `id` field for reconnection support.  **Note:** `Last-Event-ID` header is accepted but not used for replay. 
*
* userId String 
* returns String
* */
const apiUsersUserIdTransactionEventsGET = ({ userId }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        userId,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* List user transactions
* Returns transactions for a user within a date range.  Supports two pagination modes: - **Cursor-based**: Use `cursor` parameter from previous response's `next_cursor` - **Offset/limit**: Use `page` and `limit` parameters  **Note:** If no pagination parameters are provided, ALL transactions are returned. For large date ranges this can be 10,000+ records.  Transactions are returned in arbitrary order. Client-side sorting is required.  No category filtering is available. All categories are included in the response. 
*
* userId String 
* from date 
* to date 
* cursor String Cursor for cursor-based pagination (optional)
* page Integer Page number (1-indexed) for offset pagination (optional)
* limit Integer Number of items per page (default 50 when using pagination) (optional)
* returns _api_users__userId__transactions_get_200_response
* */
const apiUsersUserIdTransactionsGET = ({ userId, from, to, cursor, page, limit }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        userId,
        from,
        to,
        cursor,
        page,
        limit,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Health check
*
* returns _health_get_200_response
* */
const healthGET = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* API discovery
*
* no response value expected for this operation
* */
const rootGET = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  apiUsersUserIdReliabilityGET,
  apiUsersUserIdTransactionEventsGET,
  apiUsersUserIdTransactionsGET,
  healthGET,
  rootGET,
};
