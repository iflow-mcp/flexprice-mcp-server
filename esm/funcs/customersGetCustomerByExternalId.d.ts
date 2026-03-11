import { FlexpriceCore } from "../core.js";
import { RequestOptions } from "../lib/sdks.js";
import { APIError } from "../models/errors/apierror.js";
import { ConnectionError, InvalidRequestError, RequestAbortedError, RequestTimeoutError, UnexpectedClientError } from "../models/errors/httpclienterrors.js";
import { SDKValidationError } from "../models/errors/sdkvalidationerror.js";
import { GetCustomerByExternalIdRequest } from "../models/getcustomerbyexternalidop.js";
import { APIPromise } from "../types/async.js";
import { Result } from "../types/fp.js";
/**
 * Get customer by external ID
 *
 * @remarks
 * Use when resolving a customer by your app's id (e.g. from your user table). Ideal for integrations that key by external id.
 */
export declare function customersGetCustomerByExternalId(client$: FlexpriceCore, request: GetCustomerByExternalIdRequest, options?: RequestOptions): APIPromise<Result<Response, APIError | SDKValidationError | UnexpectedClientError | InvalidRequestError | RequestAbortedError | RequestTimeoutError | ConnectionError>>;
//# sourceMappingURL=customersGetCustomerByExternalId.d.ts.map