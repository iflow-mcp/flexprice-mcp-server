// Auto-generated at build time
export const toolNames = [
    {
        "name": "update-customer",
        "description": "Update customer\n\nUse when updating customer details (e.g. name, email, or metadata). Identify by id or external_customer_id."
    },
    {
        "name": "create-customer",
        "description": "Create customer\n\nUse when onboarding a new billing customer (e.g. sign-up or CRM sync). Ideal for linking via external_customer_id to your app's user id."
    },
    {
        "name": "get-customer-by-external-id",
        "description": "Get customer by external ID\n\nUse when resolving a customer by your app's id (e.g. from your user table). Ideal for integrations that key by external id."
    },
    {
        "name": "query-customer",
        "description": "Query customers\n\nUse when listing or searching customers (e.g. admin CRM or reporting). Returns a paginated list; supports filtering and sorting."
    },
    {
        "name": "get-customer-usage-summary",
        "description": "Get customer usage summary\n\nUse when showing a customer's usage (e.g. portal or overage alerts). Identify by customer_id or customer_lookup_key; supports filters."
    },
    {
        "name": "get-customer",
        "description": "Get customer\n\nUse when you need to load a single customer (e.g. for a billing portal or to attach a subscription)."
    },
    {
        "name": "delete-customer",
        "description": "Delete customer\n\nUse when removing a customer (e.g. GDPR or churn). Returns 204 No Content on success."
    },
    {
        "name": "get-customer-entitlements",
        "description": "Get customer entitlements\n\nUse when checking what a customer can access (e.g. feature gating or usage limits). Supports optional filters (feature_ids, subscription_ids)."
    },
    {
        "name": "get-customer-upcoming-grants",
        "description": "Get upcoming credit grant applications\n\nUse when showing upcoming or pending credits for a customer (e.g. in a portal or for forecasting)."
    },
    {
        "name": "get-customer-invoice-summary",
        "description": "Get customer invoice summary\n\nUse when showing a customer's invoice overview (e.g. billing portal or balance summary). Includes totals and multi-currency breakdown."
    },
    {
        "name": "create-invoice",
        "description": "Create one-off invoice\n\nUse when creating a manual or one-off invoice (e.g. custom charge or non-recurring billing). Invoice is created in draft; finalize when ready."
    },
    {
        "name": "get-invoice-preview",
        "description": "Get invoice preview\n\nUse when showing a customer what they will be charged (e.g. preview before checkout or plan change). No invoice is created."
    },
    {
        "name": "query-invoice",
        "description": "Query invoices\n\nUse when listing or searching invoices (e.g. admin view or customer history). Returns a paginated list; supports filtering by customer, status, date range."
    },
    {
        "name": "get-invoice",
        "description": "Get invoice\n\nUse when loading an invoice for display or editing (e.g. portal or reconciliation). Supports group_by for usage breakdown and force_runtime_recalculation."
    },
    {
        "name": "update-invoice",
        "description": "Update invoice\n\nUse when updating invoice metadata or due date (e.g. PDF URL, net terms). For paid invoices only safe fields can be updated."
    },
    {
        "name": "trigger-invoice-comms-webhook",
        "description": "Trigger invoice communication webhook\n\nUse when sending an invoice to the customer (e.g. trigger email or Slack). Payload includes full invoice details for your integration."
    },
    {
        "name": "finalize-invoice",
        "description": "Finalize invoice\n\nUse when locking an invoice for payment (e.g. after review). Once finalized, line items are locked; invoice can be paid or voided."
    },
    {
        "name": "update-invoice-payment-status",
        "description": "Update invoice payment status\n\nUse when reconciling payment status from an external gateway or manual entry (e.g. mark paid after bank confirmation)."
    },
    {
        "name": "attempt-invoice-payment",
        "description": "Attempt invoice payment\n\nUse when paying an invoice with the customer's wallet balance (e.g. prepaid credits or balance applied at checkout)."
    },
    {
        "name": "get-invoice-pdf",
        "description": "Get invoice PDF\n\nUse when delivering an invoice PDF to the customer (e.g. email attachment or download). Use url=true for a presigned URL instead of binary."
    },
    {
        "name": "recalculate-invoice",
        "description": "Recalculate invoice (voided invoice)\n\nStarts an async workflow that creates a fresh replacement invoice for a voided SUBSCRIPTION invoice (same billing period). Returns workflow_id and run_id; poll workflow status or GET the new invoice via recalculated_invoice_id after completion."
    },
    {
        "name": "recalculate-invoice-v2",
        "description": "Recalculate draft invoice (v2)\n\nRecalculates a draft SUBSCRIPTION invoice in-place (replaces line items, reapplies credits/coupons/taxes). Use when subscription or usage data changed before finalizing."
    },
    {
        "name": "void-invoice",
        "description": "Void invoice\n\nUse when cancelling an invoice (e.g. order cancelled or duplicate). Only unpaid invoices can be voided."
    },
    {
        "name": "ingest-event",
        "description": "Ingest event\n\nUse when sending a single usage event from your app (e.g. one API call or one GB stored). Events are processed asynchronously; returns 202 with event_id."
    },
    {
        "name": "get-usage-analytics",
        "description": "Get usage analytics\n\nUse when building analytics views (e.g. usage by feature or customer over time). Supports filtering, grouping, and time-series breakdown."
    },
    {
        "name": "ingest-events-bulk",
        "description": "Bulk ingest events\n\nUse when batching usage events (e.g. backfill or high-volume ingestion). More efficient than single event calls; returns 202 when accepted."
    },
    {
        "name": "get-huggingface-inference-data",
        "description": "Get Hugging Face inference data\n\nUse when fetching Hugging Face inference usage or billing data (e.g. for HF-specific reporting or reconciliation)."
    },
    {
        "name": "list-raw-events",
        "description": "List raw events\n\nUse when debugging ingestion or exporting raw event data (e.g. support or audit). Returns a paginated list; supports time range and sorting."
    },
    {
        "name": "get-usage-statistics",
        "description": "Get usage statistics\n\nUse when building usage reports or dashboards across events. Supports filters and grouping; defaults to last 7 days if no range provided."
    },
    {
        "name": "get-usage-by-meter",
        "description": "Get usage by meter\n\nUse when showing usage for a specific meter (e.g. dashboard or overage check). Supports time range, filters, and grouping by customer or subscription."
    },
    {
        "name": "get-event",
        "description": "Get event\n\nUse when debugging a specific event (e.g. why it failed or how it was aggregated). Includes processing status and debug info."
    },
    {
        "name": "create-plan",
        "description": "Create plan\n\nUse when defining a new pricing plan (e.g. Free, Pro, Enterprise). Attach prices and entitlements; customers subscribe to plans."
    },
    {
        "name": "query-plan",
        "description": "Query plans\n\nUse when listing or searching plans (e.g. plan picker or admin catalog). Returns a paginated list; supports filtering and sorting."
    },
    {
        "name": "get-plan",
        "description": "Get plan\n\nUse when you need to load a single plan (e.g. for display or to create a subscription)."
    },
    {
        "name": "update-plan",
        "description": "Update plan\n\nUse when changing plan details (e.g. name, interval, or metadata). Partial update supported."
    },
    {
        "name": "delete-plan",
        "description": "Delete plan\n\nUse when retiring a plan (e.g. end-of-life). Existing subscriptions may be affected. Returns 200 with success message."
    },
    {
        "name": "plans-post-plans-id-clone",
        "description": "Clone a plan\n\nClone an existing plan, copying its active prices, published entitlements, and published credit grants"
    },
    {
        "name": "sync-plan-prices",
        "description": "Synchronize plan prices\n\nUse when you have changed plan prices and need to push them to all active subscriptions (e.g. global price update). Returns workflow ID."
    },
    {
        "name": "create-price",
        "description": "Create price\n\nUse when adding a new price to a plan or catalog (e.g. per-seat, flat, or metered). Ideal for both simple and usage-based pricing."
    },
    {
        "name": "create-prices-bulk",
        "description": "Create prices in bulk\n\nUse when creating many prices at once (e.g. importing a catalog or setting up a plan with multiple tiers)."
    },
    {
        "name": "get-price-by-lookup-key",
        "description": "Get price by lookup key\n\nUse when resolving a price by external id (e.g. from your catalog or CMS). Ideal for integrations."
    },
    {
        "name": "query-price",
        "description": "Query prices\n\nUse when listing or searching prices (e.g. plan builder or catalog). Returns a paginated list; supports filtering and sorting."
    },
    {
        "name": "get-price",
        "description": "Get price\n\nUse when you need to load a single price (e.g. for display or editing). Response includes expanded meter and price unit when applicable."
    },
    {
        "name": "update-price",
        "description": "Update price\n\nUse when changing price configuration (e.g. amount, billing scheme, or metadata)."
    },
    {
        "name": "delete-price",
        "description": "Delete price\n\nUse when retiring a price (e.g. end-of-life or replacement). Optional effective date or cascade for subscriptions."
    }
];
//# sourceMappingURL=tool-names.js.map