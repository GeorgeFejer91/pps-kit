# Publication Workspaces

[PPS Kit paper](https://github.com/GeorgeFejer91/pps-kit-paper) is the private
companion repository for the Toolkit's software and methods paper and related
conference abstracts. Start with its [working abstracts](https://github.com/GeorgeFejer91/pps-kit-paper/blob/main/abstract.md).

From the directory containing your `pps-kit` checkout, clone the paper
repository into its own sibling folder.

```powershell
git clone https://github.com/GeorgeFejer91/pps-kit-paper.git pps-kit-paper
```

The [earlier Behavior Research Methods draft](behavior-research-methods/manuscript/README.md)
and its evidence records remain available here as source material for the paper.

Each journal-specific workspace should keep manuscript source, templates,
figures, and provenance notes separate from runtime code, local participant
outputs, validation artifacts, and private source PDFs. Do not place raw
participant data, generated acquisition outputs, private reviewer notes, or
unlicensed third-party assets here.

## Preprint formatting rules

All agents working on the PPS Kit preprint must read these rules before
drafting, editing, reviewing, or exporting it. Use *Nature Human Behaviour*'s
**Resource** format for the journal manuscript. The journal lists broadly
useful research tools under Resource. Recheck the journal's current
requirements before submission. Guidelines checked 2026-11-30. [Content types](https://www.nature.com/nathumbehav/content)

### Manuscript for submission

- Write a self-contained abstract of at most 150 words with no citations. Give
  the methodological problem, what the toolkit provides, the strongest
  supported evaluation result, and what it enables. Use an accessible title
  and list the approved authors, affiliations, and corresponding author in the
  submission material. Follow the journal's separate instructions if choosing
  double-anonymized review. [Content types](https://www.nature.com/nathumbehav/content), [Preparing your material](https://www.nature.com/nathumbehav/submission-guidelines/preparing-your-submission)
- Use an unheaded introduction followed by **Results**, **Discussion**, and
  **Methods**. Add short topical subheadings in Results and Methods and keep
  Discussion continuous. Allow up to 5,000 main-text words, excluding the
  abstract, Methods, references, and figure legends. Allow up to eight main
  figures and tables combined. References have no stated number limit.
  [Content types](https://www.nature.com/nathumbehav/content)
- Use one consecutively numbered reference list with Nature-style citations.
  For final formatting, assign numbers from the main text through Methods,
  Data availability, tables, figure legends, boxes, and Extended Data in
  that order. Number figures and tables in order and cite them in the text.
  Explain panels, sample sizes, units, and uncertainty measures in the legends
  where applicable. Use up to ten Extended Data items for essential background
  beyond the main display items. [Formatting on acceptance in principle](https://www.nature.com/nathumbehav/submission-guidelines/aip-and-formatting), [Preparing your material](https://www.nature.com/nathumbehav/submission-guidelines/preparing-your-submission)
- Put **Data availability** and then **Code availability** after Methods and
  before References. Identify the exact toolkit release or commit, profiles,
  calibration procedures, environment, and analysis code needed to reproduce
  each reported result. State material or access restrictions. Prepare the
  reporting summary and software submission checklist when requested for
  review. Include author contributions, competing interests, funding, and
  ethics or consent information as applicable. Tie timing, perception, and
  behavioral replication claims to their own evidence.
  [Editorial policies](https://www.nature.com/nathumbehav/editorial-policies), [Reporting and availability standards](https://www.nature.com/nature/editorial-policies/reporting-standards)
- Initial submission can use a readable PDF or Word file, or a compiled PDF
  from TeX/LaTeX. On acceptance in principle, supply editable Word or
  TeX/LaTeX and follow the final figure and reference instructions.
  [Initial formatting](https://www.nature.com/nathumbehav/submission-guidelines/initial-formatting), [Formatting on acceptance in principle](https://www.nature.com/nathumbehav/submission-guidelines/aip-and-formatting)

### Formatting checks before handoff

Run the [Resource format gate](https://github.com/GeorgeFejer91/pps-kit-paper/blob/main/for-ai/VERIFICATION.md#submission-checks)
after editing the submission manuscript and before any submission-ready
export. From the companion manuscript checkout, run
`python for-ai/scripts/check_resource_format.py manuscript.md`. A nonzero
exit blocks submission-ready status. GitHub Actions runs the same check for
changes to the tracked submission manuscript.

Review the rendered submission against the publisher's requirements and
record unmet items in the manuscript checklist. For public HTML or PDF
revisions, check the A4 layout and download using the rules below.

### Public preprint and PDF

- [The public preprint page](https://ppskit.com/preprint/) presents the full
  paper in a single column up to 210 mm wide that reflows on narrow screens.
  The A4 PDF uses one-inch margins, a title and structured abstract on the
  first page, and numbered pages for the main text and references. Keep
  **Download PDF** above the manuscript and out of the printed content.
  [APA abstract and keywords guide](https://apastyle.apa.org/instructional-aids/abstract-keywords-guide.pdf)
- Update the public manuscript in `website/preprint/index.html`. Print the
  assembled page in Chromium using the CSS A4 page size with browser headers
  and footers off. Use the complete output for `website/preprint/pps-kit.pdf`
  and the first page for the legacy `website/preprint/pps-kit-preview.pdf`.
  Check selectable text, dimensions, pagination, figures, tables, and links.
- Publish only material cleared for the web. Verify the deployed **Download
  PDF** button serves the full paper and the manuscript's public supplements
  open from both the page and the PDF.
  [Preprint policy](https://www.nature.com/nathumbehav/editorial-policies/preprints-conference-proceedings)
