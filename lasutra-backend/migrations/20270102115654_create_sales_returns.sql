
CREATE TABLE sales.returns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_number VARCHAR(50) UNIQUE NOT NULL,
    order_id UUID NOT NULL REFERENCES sales.orders(id),
    status VARCHAR(25) NOT NULL DEFAULT 'requested'
        CHECK (status IN (
            'requested',
            'approved',
            'rejected',
            'in_transit',
            'received',
            'inspected',
            'completed',
            'cancelled'
        )),
    reason TEXT,
    admin_notes TEXT,
    reviewed_by UUID REFERENCES iam.employees(id),
    reviewed_at TIMESTAMPTZ,
    received_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX returns_order_idx
ON sales.returns (order_id);

CREATE INDEX returns_status_created_idx
ON sales.returns (status, created_at DESC);