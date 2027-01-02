
CREATE SCHEMA content;

CREATE TABLE content.media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storage_key TEXT UNIQUE NOT NULL,
    mime_type TEXT NOT NULL
        CHECK (mime_type IN (
            'image/jpeg',
            'image/png',
            'image/webp',
            'image/avif',
            'video/mp4',
            'video/webm',
            'audio/mpeg',
            'audio/ogg',
            'audio/mp4',
            'audio/webm',
            'model/gltf-binary',
            'model/gltf+json',
            'text/vtt'
        )),
    width INT CHECK (width IS NULL OR width > 0),
    height INT CHECK (height IS NULL OR height > 0),
    bytes BIGINT CHECK (bytes IS NULL OR bytes >= 0),
    alt_text TEXT,
    uploaded_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
