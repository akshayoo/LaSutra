
CREATE TABLE sales.refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES sales.payments(id),
    provider_refund_id TEXT,
    amount BIGINT NOT NULL CHECK (amount > 0),
    reason TEXT,
    status VARCHAR(25) NOT NULL DEFAULT 'pending'
        CHECK (status IN (
            'pending',
            'processing',
            'succeeded',
            'failed',
            'cancelled'
        )),
    created_by UUID REFERENCES iam.employees(id),
    refunded_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (payment_id, provider_refund_id)
);

CREATE INDEX refunds_payment_idx
ON sales.refunds (payment_id, created_at DESC);