import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { DtoGetUsageRequest } from "../models/dtogetusagerequest.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Get usage statistics
 *
 * @remarks
 * Use when building usage reports or dashboards across events. Supports filters and grouping; defaults to last 7 days if no range provided.
 */
export declare function eventsGetUsageStatistics(client$: FlexpriceCore, request: DtoGetUsageRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=eventsGetUsageStatistics.d.ts.map