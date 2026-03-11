import * as z from "zod";
import { ErrorsErrorDetail } from "./errorserrordetail.js";
export type ErrorsErrorResponse = {
    error?: ErrorsErrorDetail | undefined;
    success?: boolean | undefined;
};
export declare const ErrorsErrorResponse$zodSchema: z.ZodType<ErrorsErrorResponse>;
//# sourceMappingURL=errorserrorresponse.d.ts.map