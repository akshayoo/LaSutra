
CREATE TABLE sales.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    cart_id UUID UNIQUE REFERENCES sales.carts(id),
    customer_id UUID NOT NULL REFERENCES iam.customers(id),
    customer_email TEXT,
    customer_phone VARCHAR(20),
    status VARCHAR(25) NOT NULL DEFAULT 'placed'
        CHECK (status IN (
            'placed',
            'confirmed',
            'processing',
            'shipped',
            'delivered',
            'cancelled'
        )),
    payment_status VARCHAR(25) NOT NULL DEFAULT 'pending'
        CHECK (payment_status IN (
            'pending',
            'paid',
            'failed',
            'partially_refunded',
            'refunded'
        )),
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    subtotal BIGINT NOT NULL CHECK (subtotal >= 0),
    discount_total BIGINT NOT NULL DEFAULT 0 CHECK (discount_total >= 0),
    shipping_total BIGINT NOT NULL DEFAULT 0 CHECK (shipping_total >= 0),
    tax_total BIGINT NOT NULL DEFAULT 0 CHECK (tax_total >= 0),
    grand_total BIGINT NOT NULL CHECK (grand_total >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (customer_email IS NOT NULL OR customer_phone IS NOT NULL),
    CHECK (discount_total <= subtotal),
    CHECK (grand_total = subtotal - discount_total + shipping_total),
    CHECK (tax_total <= grand_total)
);

CREATE INDEX orders_customer_created_idx
ON sales.orders (customer_id, created_at DESC);

CREATE INDEX orders_status_created_idx
ON sales.orders (status, created_at DESC);