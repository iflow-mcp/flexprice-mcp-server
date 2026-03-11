import * as z from "zod";
export type Value = {
    array?: Array<string> | undefined;
    boolean?: boolean | undefined;
    date?: string | undefined;
    number?: number | undefined;
    string?: string | undefined;
};
export declare const Value$zodSchema: z.ZodType<Value>;
//# sourceMappingURL=value.d.ts.map