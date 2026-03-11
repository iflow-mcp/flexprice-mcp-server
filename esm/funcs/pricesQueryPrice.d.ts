import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { PriceFilter } from "../models/pricefilter.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Query prices
 *
 * @remarks
 * Use when listing or searching prices (e.g. plan builder or catalog). Returns a paginated list; supports filtering and sorting.
 */
export declare function pricesQueryPrice(client$: FlexpriceCore, request: PriceFilter, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=pricesQueryPrice.d.ts.map