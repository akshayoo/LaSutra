
CREATE TABLE catalog.product_variant_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_variant_id UUID NOT NULL REFERENCES catalog.product_variants(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES content.media_assets(id),
    kind TEXT NOT NULL CHECK (kind IN ('image', 'video', 'audio', 'model_3d')),
    position INT NOT NULL DEFAULT 0 CHECK (position >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (product_variant_id, asset_id)
);