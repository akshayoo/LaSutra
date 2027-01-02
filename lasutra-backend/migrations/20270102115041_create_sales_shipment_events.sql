
CREATE TABLE sales.shipment_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID NOT NULL REFERENCES sales.shipments(id),
    event_type VARCHAR(30) NOT NULL
        CHECK (event_type IN (
            'packed',
            'shipped',
            'picked_up',
            'in_transit',
            'out_for_delivery',
            'delivery_attempted',
            'delivered',
            'failed',
            'returned',
            'cancelled'
        )),
    location TEXT,
    description TEXT,
    provider_event_id TEXT,
    occurred_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (shipment_id, provider_event_id)
);

CREATE INDEX shipment_events_shipment_idx
ON sales.shipment_events (shipment_id, occurred_at DESC);