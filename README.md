# DLBSearch

Semester research project analyzing transcriptomic datasets for dementia with
Lewy bodies (DLB/LBD), Alzheimer's disease (AD), and related
neurodegenerative comparisons.

## Repository layout

- `Experiment1/` - initial GEO microarray analysis workflow and QC outputs.
- `Experiment2_GSE139384/` - GSE139384 analysis, SAM results, plots, and QC.
- `Experiment3_FullAnalysis/` - combined AD/LBD analyses, meta-analysis outputs,
  pathway enrichment, and summary visualizations.
- `Experiment4_Reanalysis/` - per-dataset reanalysis workflows and differential
  expression outputs.
- `Experiment5_Representation/` - curated AD/LBD result tables, master dataset
  creation/filtering scripts, and generated report artifacts.
- `install_packages.R` - installs R and Bioconductor packages used by the RMarkdown
  analyses.
- `pyproject.toml` / `uv.lock` - Python dependency metadata for helper scripts.

## Setup

Install the R dependencies:

```sh
Rscript install_packages.R
```

Install the Python dependencies with `uv`:

```sh
uv sync
```

If `uv` is not available, the Python helper scripts require `pandas`; the root
project also records `numpy`, `scipy`, and `reportlab`.

## Reproducing key generated data

Create the Experiment 5 master dataset:

```sh
python Experiment5_Representation/create_master_dataset.py
```

Filter sparse columns from that master dataset:

```sh
python Experiment5_Representation/filter_master_dataset.py
```

The RMarkdown files can be opened in RStudio or rendered with `rmarkdown::render`
after dependencies are installed.

## Publishing notes

The repository is configured to ignore local environments, RStudio state,
macOS metadata files, and rendered HTML/JavaScript report assets. TSV files are
configured for Git LFS in `.gitattributes`; install and enable Git LFS before
pushing large data files to the final repository.
