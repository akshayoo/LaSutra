
CREATE TABLE sales.shipment_item_units (
    shipment_item_id UUID NOT NULL REFERENCES sales.shipment_items(id),
    stock_unit_id UUID NOT NULL REFERENCES inventory.stock_units(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (shipment_item_id, stock_unit_id)
);

CREATE INDEX shipment_item_units_stock_unit_idx
ON sales.shipment_item_units (stock_unit_id);