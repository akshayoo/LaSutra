
CREATE TABLE catalog.wishlist_items (
    customer_id UUID NOT NULL REFERENCES iam.customers(id) ON DELETE CASCADE,
    product_variant_id UUID NOT NULL REFERENCES catalog.product_variants(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (customer_id, product_variant_id)
);

CREATE INDEX wishlist_items_variant_idx
ON catalog.wishlist_items (product_variant_id);