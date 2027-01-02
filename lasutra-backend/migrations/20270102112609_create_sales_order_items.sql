
CREATE TABLE sales.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES sales.orders(id),
    product_variant_id UUID NOT NULL REFERENCES catalog.product_variants(id),
    product_name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) NOT NULL,
    color_name VARCHAR(100) NOT NULL,
    size_code VARCHAR(50) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_mrp BIGINT CHECK (unit_mrp IS NULL OR unit_mrp >= 0),
    unit_price BIGINT NOT NULL CHECK (unit_price >= 0),
    discount_total BIGINT NOT NULL DEFAULT 0 CHECK (discount_total >= 0),
    tax_total BIGINT NOT NULL DEFAULT 0 CHECK (tax_total >= 0),
    line_total BIGINT NOT NULL CHECK (line_total >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (discount_total <= quantity * unit_price),
    CHECK (line_total = quantity * unit_price - discount_total),
    CHECK (tax_total <= line_total),
    UNIQUE (order_id, product_variant_id)
);

CREATE INDEX order_items_variant_idx
ON sales.order_items (product_variant_id);