
CREATE TABLE catalog.product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
    color_id UUID NOT NULL REFERENCES catalog.colors(id),
    size_id UUID NOT NULL REFERENCES catalog.sizes(id),
    sku VARCHAR(100) UNIQUE NOT NULL,
    barcode VARCHAR(100) UNIQUE,
    mrp BIGINT CHECK (mrp IS NULL OR mrp >= 0),
    selling_price BIGINT CHECK (selling_price IS NULL OR selling_price >= 0),
    weight_g INT CHECK (weight_g IS NULL OR weight_g > 0),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (product_id, color_id, size_id)
);
