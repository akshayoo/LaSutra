
CREATE TABLE catalog.product_attribute_values (
    product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
    attribute_value_id UUID NOT NULL REFERENCES catalog.attribute_values(id) ON DELETE CASCADE,
    PRIMARY KEY (product_id, attribute_value_id)
);

CREATE INDEX product_attribute_values_value_idx
ON catalog.product_attribute_values (attribute_value_id);