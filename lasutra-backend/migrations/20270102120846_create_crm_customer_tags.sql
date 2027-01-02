
CREATE TABLE crm.customer_tags (
    customer_id UUID NOT NULL REFERENCES iam.customers(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES crm.tags(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES iam.employees(id),
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (customer_id, tag_id)
);

CREATE INDEX customer_tags_tag_idx
ON crm.customer_tags (tag_id);