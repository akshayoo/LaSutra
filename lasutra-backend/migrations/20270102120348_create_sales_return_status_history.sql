
CREATE TABLE sales.return_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_id UUID NOT NULL REFERENCES sales.returns(id),
    previous_status VARCHAR(25)
        CHECK (previous_status IN (
            'requested',
            'approved',
            'rejected',
            'in_transit',
            'received',
            'inspected',
            'completed',
            'cancelled'
        )),
    new_status VARCHAR(25) NOT NULL
        CHECK (new_status IN (
            'requested',
            'approved',
            'rejected',
            'in_transit',
            'received',
            'inspected',
            'completed',
            'cancelled'
        )),
    changed_by UUID REFERENCES iam.employees(id),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        previous_status IS NULL
        OR previous_status <> new_status
    )
);

CREATE INDEX return_status_history_return_idx
ON sales.return_status_history (return_id, created_at DESC);