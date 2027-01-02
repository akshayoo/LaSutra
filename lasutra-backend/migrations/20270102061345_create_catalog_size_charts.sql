
CREATE TABLE catalog.size_charts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID UNIQUE NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
    measurements JSONB NOT NULL CHECK (jsonb_typeof(measurements) = 'object'),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);