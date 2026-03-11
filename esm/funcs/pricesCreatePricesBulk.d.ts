import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DtoCreateBulkPriceRequest } from "../models/dtocreatebulkpricerequest.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Create prices in bulk
 *
 * @remarks
 * Use when creating many prices at once (e.g. importing a catalog or setting up a plan with multiple tiers).
 */
export declare function pricesCreatePricesBulk(client$: FlexpriceCore, request: DtoCreateBulkPriceRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=pricesCreatePricesBulk.d.ts.map