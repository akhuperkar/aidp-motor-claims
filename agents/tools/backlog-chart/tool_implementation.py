"""AIDP Custom Code tool for the Juniper Coast backlog chart."""

from aidputils.agents.tools.custom_tools.base import CustomToolBase
from chart_data import backlog_chart


@CustomToolBase.register
class JuniperBacklogChart(CustomToolBase):
    """Build an OAChart from a verified Juniper Coast Gold portfolio row."""

    @classmethod
    def _execute_tool(cls, conf, runtime_params, **context_vars):
        return backlog_chart(
            runtime_params.get("fixture_id"),
            runtime_params.get("as_of_date"),
            runtime_params.get("open_claims"),
            runtime_params.get("overdue_claims"),
            runtime_params.get("at_risk_claims"),
        )
