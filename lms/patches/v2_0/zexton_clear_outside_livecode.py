import frappe


def execute():
	"""Zexton: learners' code must not run on Frappe's public server (the old default)."""
	if "frappe.io" in (frappe.db.get_single_value("LMS Settings", "livecode_url") or ""):
		frappe.db.set_single_value("LMS Settings", "livecode_url", "")
