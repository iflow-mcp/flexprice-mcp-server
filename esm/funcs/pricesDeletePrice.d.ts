import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DeletePriceRequest } from "../models/deletepriceop.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Delete price
 *
 * @remarks
 * Use when retiring a price (e.g. end-of-life or replacement). Optional effective date or cascade for subscriptions.
 */
export declare function pricesDeletePrice(client$: FlexpriceCore, request: DeletePriceRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=pricesDeletePrice.d.ts.map