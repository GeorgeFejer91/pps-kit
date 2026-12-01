"""Build the manuscript's documentation chart and supplementary citation chart."""
from collections import Counter
import csv
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Patch


ROOT = Path(__file__).resolve().parents[1]
FIELDS = {
    "auditory_stimulus": "Auditory stimulus",
    "trajectory_kinematics": "Trajectory and kinematics",
    "trial_sequence": "Within-trial sequence",
    "task_response": "Task and response",
    "jitter_iti_policy": "Inter-trial timing",
    "soa_schedule": "Stimulus onset schedule",
    "tactile_target": "Tactile target",
    "baseline_trial_contract": "Baseline trials",
    "catch_trial_contract": "Catch trials",
    "repetition_allocation": "Repetition allocation",
    "block_order_contract": "Block order",
}
AUDIT_GROUPS = {
    "Reported or derivable": ("#126279", "", {"reported_complete", "derived_complete"}),
    "Explicitly absent": ("#E4A33D", "xx", {"explicitly_absent"}),
    "Unresolved": (
        "#D3D7DC",
        "///",
        {
            "approximation_required", "partial", "conflicting_evidence", "low_confidence",
            "not_reported", "source_unavailable", "not_assessed", "composite_requires_split",
            "mixed_across_studies", "not_reported_after_review", "missing",
        },
    ),
    "Not applicable": ("#F3EEE3", "", {"not_applicable"}),
}
STATUS_TO_GROUP = {
    status: group for group, (_, _, statuses) in AUDIT_GROUPS.items() for status in statuses
}
INK = "#263239"
PLOT_STYLE = {
    "font.family": "DejaVu Sans",
    "font.size": 9,
    "text.color": INK,
    "axes.labelcolor": INK,
    "xtick.color": INK,
    "ytick.color": INK,
    "pdf.fonttype": 42,
}


def read_data(filename):
    with (ROOT / "evidence" / filename).open(encoding="utf-8", newline="") as source:
        return list(csv.DictReader(source))


def save(fig, filename):
    for extension in ("png", "pdf"):
        fig.savefig(
            ROOT / "figures" / f"{filename}.{extension}",
            dpi=300,
            facecolor="white",
        )
    plt.close(fig)


def documentation_chart():
    records = read_data("design-documentation.csv")
    if len({record["experiment_record"] for record in records}) != len(records):
        raise ValueError("Duplicate experiment record")
    rows = {
        label: Counter(STATUS_TO_GROUP[record[field]] for record in records)
        for field, label in FIELDS.items()
    }

    fig, ax = plt.subplots(figsize=(7.1, 4.9))
    fig.subplots_adjust(left=0.29, right=0.97, top=0.94, bottom=0.25)
    for position, counts in enumerate(rows.values()):
        start = 0
        for group, (color, hatch, _) in AUDIT_GROUPS.items():
            n = counts[group]
            if n:
                ax.barh(
                    position, n, left=start, height=0.69, color=color, hatch=hatch,
                    edgecolor=INK, linewidth=0.45, zorder=2,
                )
            start += n
    ax.set_yticks(range(len(rows)), list(rows))
    ax.set_xlim(0, len(records))
    ax.set_xticks([0, 40, 80, 120, 160, len(records)])
    ax.invert_yaxis()
    ax.set_xlabel(f"Confirmed experiment records (n = {len(records)})", labelpad=8)
    ax.grid(axis="x", color="#C5C9CB", linewidth=0.5, zorder=0)
    ax.tick_params(axis="both", length=0, pad=5)
    for spine in ax.spines.values():
        spine.set_visible(False)

    labels = [
        Patch(facecolor=color, hatch=hatch, edgecolor=INK, linewidth=0.55, label=group)
        for group, (color, hatch, _) in AUDIT_GROUPS.items()
    ]
    fig.legend(handles=labels, loc="lower center", bbox_to_anchor=(0.56, 0.045),
               ncol=2, frameon=False, handlelength=2.4, columnspacing=2)
    save(fig, "design-documentation")


def citation_chart():
    papers = sorted(
        read_data("corpus-references.csv"),
        key=lambda paper: (int(paper["network_year"]), paper["paper_id"]),
    )
    ranks = {paper["paper_id"]: index for index, paper in enumerate(papers)}
    links = read_data("citation-edges.csv")
    coordinates = [
        (ranks[edge["cited_paper_id"]], ranks[edge["citing_paper_id"]]) for edge in links
    ]
    if len(set(coordinates)) != len(links):
        raise ValueError("Duplicate directed citation")

    markers = sorted({papers[0]["network_year"], "2010", "2015", "2020", "2025"},
                     key=int)
    ticks = [next(i for i, paper in enumerate(papers) if paper["network_year"] == year)
             for year in markers]
    x, y = zip(*coordinates)
    fig, ax = plt.subplots(figsize=(7.1, 6.8))
    fig.subplots_adjust(left=0.17, right=0.95, bottom=0.15, top=0.91)
    ax.scatter(x, y, marker="s", s=9, linewidths=0, color="#126279", zorder=2)
    ax.set_aspect("equal", adjustable="box")
    ax.set(xlim=(-1, len(papers)), ylim=(-1, len(papers)),
           xlabel="Cited record (ordered by year)", ylabel="Citing record (ordered by year)")
    ax.set_xticks(ticks, markers)
    ax.set_yticks(ticks, markers)
    ax.grid(color="#D1D7DA", linewidth=0.55, zorder=0)
    ax.set_axisbelow(True)
    ax.tick_params(length=0, pad=5)
    ax.title.set_text(f"{len(links)} captured citations among {len(papers)} publication records")
    ax.title.set_fontsize(11)
    ax.title.set_y(1.035)
    for spine in ax.spines.values():
        spine.set_color("#6A757A")
        spine.set_linewidth(0.65)
    save(fig, "citation-matrix")


if __name__ == "__main__":
    with plt.rc_context(PLOT_STYLE):
        documentation_chart()
        citation_chart()
