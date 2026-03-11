import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { SyncPlanPricesRequest } from "../models/syncplanpricesop.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Synchronize plan prices
 *
 * @remarks
 * Use when you have changed plan prices and need to push them to all active subscriptions (e.g. global price update). Returns workflow ID.
 */
export declare function plansSyncPlanPrices(client$: FlexpriceCore, request: SyncPlanPricesRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=plansSyncPlanPrices.d.ts.map