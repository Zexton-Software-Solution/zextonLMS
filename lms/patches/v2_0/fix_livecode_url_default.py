import frappe


def execute():
	livecode_url = frappe.db.get_single_value("LMS Settings", "livecode_url")
	if livecode_url == "https://support.zexton.com":
		frappe.db.set_single_value("LMS Settings", "livecode_url", "https://support.zexton.com")
