
CREATE TABLE inventory.stock_units (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_variant_id UUID NOT NULL REFERENCES catalog.product_variants(id),
    warehouse_id UUID,
    status VARCHAR(25) NOT NULL DEFAULT 'pending_receipt'
        CHECK (status IN (
            'pending_receipt',
            'available',
            'reserved',
            'shipped',
            'in_transit'
        )),
    received_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (warehouse_id, product_variant_id)
        REFERENCES inventory.stock_levels (
            warehouse_id,
            product_variant_id
        ),
    CHECK ((status IN ('available', 'reserved') AND warehouse_id IS NOT NULL) OR
    (status IN ('pending_receipt', 'shipped', 'in_transit') AND warehouse_id IS NULL))
);

CREATE INDEX stock_units_variant_idx
ON inventory.stock_units (product_variant_id);

CREATE INDEX stock_units_warehouse_status_idx
ON inventory.stock_units (warehouse_id, status);