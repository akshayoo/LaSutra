
CREATE TABLE catalog.products(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    style_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category_id UUID NOT NULL REFERENCES catalog.categories(id),
    gender VARCHAR(50) NOT NULL CHECK(gender IN ('women', 'men', 'unisex', 'not_applicable')),
    short_description TEXT,
    description TEXT,
    fabric VARCHAR(255),
    fit VARCHAR(100),
    care_instructions TEXT,
    mrp BIGINT CHECK(mrp IS NULL OR mrp >=0),
    selling_price BIGINT CHECK(selling_price is NULL OR selling_price >=0),
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    hsn_code VARCHAR(20),
    gst_rate NUMERIC(5,2) CHECK(gst_rate IS NULL OR gst_rate BETWEEN 0 AND 100),
    status VARCHAR(25) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)
