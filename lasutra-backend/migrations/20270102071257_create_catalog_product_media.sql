
CREATE TABLE catalog.product_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
    color_id UUID REFERENCES catalog.colors(id),
    asset_id UUID NOT NULL REFERENCES content.media_assets(id),
    kind TEXT NOT NULL CHECK (kind IN ('image', 'video', 'audio', 'model_3d')),
    position INT NOT NULL DEFAULT 0 CHECK (position >= 0),
    is_primary BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (NOT is_primary OR kind = 'image'),
    UNIQUE NULLS NOT DISTINCT (product_id, color_id, asset_id)
);

CREATE UNIQUE INDEX product_media_primary_color_idx
ON catalog.product_media (product_id, color_id)
WHERE is_primary = true AND color_id IS NOT NULL;

CREATE UNIQUE INDEX product_media_primary_general_idx
ON catalog.product_media (product_id)
WHERE is_primary = true AND color_id IS NULL;