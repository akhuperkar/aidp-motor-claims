"""Build a reproducible custom tool upload for Agent Builder."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
target = root / "build/Backlog_Chart.zip"
target.parent.mkdir(exist_ok=True)
with ZipFile(target, "w") as z:
    for name in ("tool_config.json", "tool_implementation.py", "chart_data.py"):
        data = (root / "agents/tools/backlog-chart" / name).read_bytes()
        z.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED)
print(target)
