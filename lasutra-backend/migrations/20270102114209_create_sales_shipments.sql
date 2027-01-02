
CREATE TABLE sales.shipments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES sales.orders(id),

    warehouse_id UUID NOT NULL REFERENCES inventory.warehouses(id),
    shipping_provider VARCHAR(100),
    tracking_number VARCHAR(100),
    tracking_url TEXT,
    status VARCHAR(25) NOT NULL DEFAULT 'pending'
        CHECK (status IN (
            'pending',
            'packed',
            'shipped',
            'in_transit',
            'delivered',
            'failed',
            'returned',
            'cancelled'
        )),

    shipped_at TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        delivered_at IS NULL
        OR shipped_at IS NULL
        OR delivered_at >= shipped_at
    )
);

CREATE INDEX shipments_order_idx
ON sales.shipments (order_id);

CREATE INDEX shipments_warehouse_idx
ON sales.shipments (warehouse_id);