import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { GetPriceByLookupKeyRequest } from "../models/getpricebylookupkeyop.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Get price by lookup key
 *
 * @remarks
 * Use when resolving a price by external id (e.g. from your catalog or CMS). Ideal for integrations.
 */
export declare function pricesGetPriceByLookupKey(client$: FlexpriceCore, request: GetPriceByLookupKeyRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=pricesGetPriceByLookupKey.d.ts.map