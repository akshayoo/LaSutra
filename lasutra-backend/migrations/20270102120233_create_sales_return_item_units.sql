
CREATE TABLE sales.return_item_units (
    return_item_id UUID NOT NULL REFERENCES sales.return_items(id),
    stock_unit_id UUID NOT NULL REFERENCES inventory.stock_units(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (return_item_id, stock_unit_id)
);

CREATE INDEX return_item_units_stock_unit_idx
ON sales.return_item_units (stock_unit_id);