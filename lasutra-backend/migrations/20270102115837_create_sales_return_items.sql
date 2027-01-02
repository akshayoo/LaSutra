
CREATE TABLE sales.return_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    return_id UUID NOT NULL REFERENCES sales.returns(id),
    order_item_id UUID NOT NULL REFERENCES sales.order_items(id),
    quantity INT NOT NULL CHECK (quantity > 0),

    reason TEXT,
    item_condition VARCHAR(25)
        CHECK (item_condition IN (
            'unopened',
            'like_new',
            'used',
            'damaged',
            'defective'
        )),
    inspection_notes TEXT,
    inspected_by UUID REFERENCES iam.employees(id),
    inspected_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (return_id, order_item_id)
);

CREATE INDEX return_items_order_item_idx
ON sales.return_items (order_item_id);