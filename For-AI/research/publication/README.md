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

Use *Nature Human Behaviour*'s **Resource** format as the working model for
the PPS Kit methods paper. The journal lists broadly useful research tools
under Resource. Confirm the submission category and current rules when the
manuscript is ready. Guidelines checked 2026-11-30. [Content types](https://www.nature.com/nathumbehav/content)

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

### Public abstract preview and PDF

- [The public preprint page](https://ppskit.com/preprint/) uses a single-column
  preview up to 210 mm wide with a fluid layout on narrow screens. The one-page
  preview combines an APA-style title and byline with the structured abstract
  and keywords. Use A4 paper, one-inch print margins, and double-spaced abstract
  text. The print layout uses run-in section labels to fit on one page.
  Keep **Download PDF** at the upper right above the paper preview and out of
  the printed content.
  [APA abstract and keywords guide](https://apastyle.apa.org/instructional-aids/abstract-keywords-guide.pdf)
- Update the public abstract in `website/preprint/index.html`. After changing
  that text or its print layout, print the assembled page in Chromium to
  `website/preprint/pps-kit-preview.pdf` using the CSS A4 page size and with
  browser headers and footers off. Check that its selectable text matches the
  public abstract, the paper measures 210 × 297 mm, and the layout reads
  cleanly. The current working abstract remains public while the submission
  abstract is prepared.
- Publish only material cleared for the web. The download serves the abstract
  PDF while the manuscript is in preparation. Once the full preprint is
  approved for public release, place it at `website/preprint/pps-kit.pdf`
  and verify the same button downloads that file on the deployed page.
  [Preprint policy](https://www.nature.com/nathumbehav/editorial-policies/preprints-conference-proceedings)
