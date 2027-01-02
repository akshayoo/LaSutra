
CREATE TABLE iam.employee_roles (
    employee_id UUID NOT NULL REFERENCES iam.employees(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES iam.roles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (employee_id, role_id)
);

CREATE INDEX employee_roles_role_idx
ON iam.employee_roles (role_id);