
CREATE TABLE sales.cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cart_id UUID NOT NULL REFERENCES sales.carts(id) ON DELETE CASCADE,
    product_variant_id UUID NOT NULL REFERENCES catalog.product_variants(id),
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (cart_id, product_variant_id)
);

CREATE INDEX cart_items_variant_idx
ON sales.cart_items (product_variant_id);