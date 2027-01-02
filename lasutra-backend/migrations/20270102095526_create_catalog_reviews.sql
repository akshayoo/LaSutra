
CREATE TABLE catalog.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES iam.customers(id),
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title VARCHAR(200),
    body TEXT,
    fit_feedback TEXT
        CHECK (fit_feedback IN (
            'too_small',
            'true_to_size',
            'too_large'
        )),
    status VARCHAR(25) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (product_id, customer_id)
);

CREATE INDEX reviews_product_status_idx
ON catalog.reviews (product_id, status, created_at DESC);

CREATE INDEX reviews_customer_idx
ON catalog.reviews (customer_id);