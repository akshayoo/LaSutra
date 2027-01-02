
CREATE TABLE sales.shipment_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shipment_id UUID NOT NULL REFERENCES sales.shipments(id),
    order_item_id UUID NOT NULL REFERENCES sales.order_items(id),
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (shipment_id, order_item_id)
);

CREATE INDEX shipment_items_order_item_idx
ON sales.shipment_items (order_item_id);