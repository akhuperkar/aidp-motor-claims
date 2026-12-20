"""Render a disjoint open-claims breakdown from one Juniper Coast Gold row."""

from datetime import date
import re


def whole_count(value):
    if isinstance(value, str) and re.fullmatch(r"[0-9]{1,10}", value):
        value = int(value)
    if type(value) not in (int, float) or not 0 <= value <= 10**9 or int(value) != value:
        raise ValueError("Expected a nonnegative, whole claim count.")
    return int(value)


def backlog_chart(fixture_id, as_of_date, open_claims, overdue_claims, at_risk_claims):
    if fixture_id != "0bc607fc85e848f84a42":
        raise ValueError("Expected the released Juniper Coast v1 fixture ID from the SQL result.")
    if not isinstance(as_of_date, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", as_of_date):
        raise ValueError("Expected the Gold snapshot date in YYYY-MM-DD format.")
    as_of = date.fromisoformat(as_of_date)
    total, overdue, at_risk = map(whole_count, (open_claims, overdue_claims, at_risk_claims))
    other_open = total - overdue - at_risk
    if other_open < 0:
        raise ValueError("Overdue plus at-risk claims cannot exceed the open backlog.")

    scope = f"Synthetic motor claims as of {as_of:%d %b %Y} UTC"
    result = {"fixture_id": fixture_id, "as_of_date": as_of_date, "component": None}
    if not total:
        result["text"] = f"{scope}. No open claims."
        return result

    stages = (
        ("Overdue", overdue, "#B03334"),
        ("At risk", at_risk, "#BB7326"),
        ("Other open", other_open, "#315F75"),
    )
    result["component"] = {
        "id": "juniper-r01-open-claims",
        "component": "OAChart",
        "type": "bar",
        "title": f"Open motor claims · {as_of:%d %b %Y} UTC",
        "orientation": "vertical",
        "xAxis": {"title": "Backlog status"},
        "yAxis": {"title": "Open claims"},
        "items": [
            {"id": position, "seriesId": "Open claims", "groupId": label, "value": count, "color": color}
            for position, (label, count, color) in enumerate(stages, 1)
        ],
    }
    result["text"] = (
        f"{scope}. The {total:,} open claims include {overdue:,} overdue, "
        f"{at_risk:,} at risk and {other_open:,} other open."
    )
    return result
