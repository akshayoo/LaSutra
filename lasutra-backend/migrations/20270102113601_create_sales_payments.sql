
CREATE TABLE sales.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES sales.orders(id),
    payment_method VARCHAR(25) NOT NULL
        CHECK (payment_method IN (
            'upi',
            'card',
            'net_banking',
            'wallet',
            'cash_on_delivery',
            'other'
        )),
    provider VARCHAR(50),
    provider_order_id TEXT,
    provider_payment_id TEXT,
    amount BIGINT NOT NULL CHECK (amount > 0),
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    status VARCHAR(25) NOT NULL DEFAULT 'pending'
        CHECK (status IN (
            'pending',
            'authorized',
            'captured',
            'failed',
            'cancelled',
            'partially_refunded',
            'refunded'
        )),
    paid_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (provider, provider_payment_id),
    CHECK (
        provider_payment_id IS NULL
        OR provider IS NOT NULL
    )
);

CREATE INDEX payments_order_idx
ON sales.payments (order_id, created_at DESC);