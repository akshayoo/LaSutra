
CREATE TABLE inventory.stock_levels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    warehouse_id UUID NOT NULL REFERENCES inventory.warehouses(id),
    product_variant_id UUID NOT NULL REFERENCES catalog.product_variants(id),
    quantity_on_hand INT NOT NULL DEFAULT 0 CHECK (quantity_on_hand >= 0),
    quantity_reserved INT NOT NULL DEFAULT 0 CHECK (quantity_reserved >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (quantity_reserved <= quantity_on_hand),
    UNIQUE (warehouse_id, product_variant_id)
);

CREATE INDEX stock_levels_product_variant_idx
ON inventory.stock_levels (product_variant_id);