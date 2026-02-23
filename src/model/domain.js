//------------------------------------------------------------------
//Domain Entities & Constants
//
//DEPARTMENTS, CATEGORIES, CONFIDENTIALITY, STATUSES
//------------------------------------------------------------------

//
export const DEPARTMENTS = [
    'Finance', 
    'Human Resources', 
    'Legal', 
    'Operations', 
    'IT', 
    'Marketing', 
    'Sales', 
    'Executive'
];

//
export const CATEGORIES = [
    'Contract', 
    'Policy', 
    'Report', 
    'Correspondence', 
    'Invoice', 
    'Personnel', 
    'Legal Document', 
    'Technical Document', 
    'Other'
];

//
export const CONFIDENTIALITY = [
    'Public', 
    'Internal', 
    'Confidential', 
    'Restricted'
];

//
export const STATUSES = [
    'Draft', 
    'Active', 
    'Archived', 
    'Pending Disposal', 
    'Disposed', 
    'Legal Hold'
];

//
export const RETENTION = [
    ["6", "6 months"],
    ["12", "1 year"],
    ["24", "2 years</SelectItem"],
    ["36", "3 years"],
    ["60", "5 years"],
    ["84", "7 years"],
    ["120", "10 years"]
]
//------------------------------------------------------------------