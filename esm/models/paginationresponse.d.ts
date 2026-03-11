import * as z from "zod";
export type PaginationResponse = {
    limit?: number | undefined;
    offset?: number | undefined;
    total?: number | undefined;
};
export declare const PaginationResponse$zodSchema: z.ZodType<PaginationResponse>;
//# sourceMappingURL=paginationresponse.d.ts.map