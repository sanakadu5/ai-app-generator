export const sampleTemplates = {
  registration: `{
  "component": "form",
  "title": "Registration",
  "subtitle": "Create your account using the fields below.",
  "fields": [
    { "type": "text", "label": "Name", "name": "name", "placeholder": "Your full name" },
    { "type": "email", "label": "Email", "name": "email", "placeholder": "hello@example.com" },
    { "type": "password", "label": "Password", "name": "password", "placeholder": "Create a secure password" },
    { "type": "select", "label": "Role", "name": "role", "options": ["Designer", "Developer", "Product"] },
    { "type": "checkbox", "label": "Subscribe to newsletter", "name": "subscribe" }
  ]
}`,
  employeeTable: `{
  "component": "table",
  "title": "Employee Directory",
  "columns": ["Name", "Title", "Department", "Location"],
  "rows": [
    ["Ava Martin", "Product Designer", "Design", "New York"],
    ["Leo Carter", "Engineering Lead", "Engineering", "Seattle"],
    ["Mia Patel", "Marketing Manager", "Marketing", "Austin"],
    ["Noah Brooks", "Customer Success", "Support", "Denver"]
  ]
}`,
  salesDashboard: `{
  "component": "dashboard",
  "title": "Sales Overview",
  "cards": [
    { "label": "Users", "value": "5,212", "icon": "users", "trend": "+12%" },
    { "label": "Revenue", "value": "$128.4k", "icon": "dollar", "trend": "+8%" },
    { "label": "Orders", "value": "842", "icon": "package", "trend": "+4%" },
    { "label": "Growth", "value": "14.2%", "icon": "bar", "trend": "+26%" }
  ],
  "stats": [
    { "title": "Conversion Rate", "value": "6.4%" },
    { "title": "Active Sessions", "value": "1238" }
  ],
  "status": "Stable"
}`,
};
