
CREATE TABLE inventory.stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    stock_level_id UUID NOT NULL REFERENCES inventory.stock_levels(id),
    movement_type VARCHAR(30) NOT NULL
        CHECK (movement_type IN (
            'purchase_receipt',
            'sale_shipment',
            'customer_return',
            'supplier_return',
            'transfer_in',
            'transfer_out',
            'adjustment'
        )),

    quantity_change INT NOT NULL CHECK (quantity_change <> 0),
    reference_type VARCHAR(50),
    reference_id UUID,
    notes TEXT,
    created_by UUID REFERENCES iam.employees(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        (movement_type IN (
            'purchase_receipt', 'customer_return', 'transfer_in'
        ) AND quantity_change > 0)
        OR
        (movement_type IN (
            'sale_shipment', 'supplier_return', 'transfer_out'
        ) AND quantity_change < 0)
        OR
        movement_type = 'adjustment'
    )
);

CREATE INDEX stock_movements_stock_level_idx
ON inventory.stock_movements (stock_level_id, created_at DESC);