export type Incident = {
    sys_id:            number;
    number:            string;
    short_description: string;
    description:       string;
    state:             string;
    impact:            number;
    urgency:           number;
    priority:          number;
    category:          string;
    subcategory:       string;
    caller_id:         string;
    opened_at:         Date;
    closed_at:         Date;
    assignment_group:  string;
    assigned_to:       string;
    comments:          string;
    close_notes:       string;
}