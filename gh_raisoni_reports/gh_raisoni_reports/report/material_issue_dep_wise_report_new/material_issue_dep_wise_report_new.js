frappe.query_reports["Material Issue Dep Wise Report New"] = {
	filters: [
		{
			fieldname: "from_date",
			label: __("From Date"),
			fieldtype: "Date",
			reqd: 1,
			default: frappe.datetime.add_months(frappe.datetime.get_today(), -1),
		},
		{
			fieldname: "to_date",
			label: __("To Date"),
			fieldtype: "Date",
			reqd: 1,
			default: frappe.datetime.get_today(),
		},
		{
			fieldname: "name",
			label: __("Material Issue ID"),
			fieldtype: "Link",
			options: "Stock Entry",
		},
		{
			fieldname: "company",
			label: __("Company"),
			fieldtype: "Link",
			options: "Company",
		},
		{
			fieldname: "custom_department",
			label: __("User Department"),
			fieldtype: "Link",
			options: "Department",
		},
		{
			fieldname: "s_warehouse",
			label: __("Warehouse"),
			fieldtype: "Link",
			options: "Warehouse",
		},
		{
			fieldname: "item_name",
			label: __("Item Name"),
			fieldtype: "Data",
		},
	],
};
