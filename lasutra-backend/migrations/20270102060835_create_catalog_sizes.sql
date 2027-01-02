
CREATE TABLE catalog.sizes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    sort_order INT NOT NULL
);
