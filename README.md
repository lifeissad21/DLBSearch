# DLBSearch

DLBSearch is a year-long research project focused on transcriptomic analysis of
dementia with Lewy bodies / Lewy body dementia (DLB/LBD), Alzheimer's disease
(AD), and related neurodegenerative disease datasets. The repository contains
RMarkdown workflows, differential expression outputs, quality-control reports,
meta-analysis results, enrichment analyses, and Python helper scripts for
combining final result tables.

The project is organized as a sequence of experiments. Earlier folders contain
individual dataset analyses and quality control. Later folders combine results
across datasets, identify shared neurodegenerative signals, and build curated
tables for final representation/reporting.

## Project goals

- Download and process public GEO microarray expression datasets.
- Perform quality control, normalization, outlier review, and sample grouping.
- Run differential expression analysis with `limma`, surrogate variable analysis,
  annotation mapping, and z-score generation.
- Compare AD and LBD/DLB signals across multiple studies.
- Run pathway enrichment and identify pan-neurodegenerative candidate genes.
- Assemble curated master datasets for final reporting and publication.

## Repository layout

```text
DLBSearch/
├── Experiment1/
├── Experiment2_GSE139384/
├── Experiment3_FullAnalysis/
├── Experiment4_Reanalysis/
├── Experiment5_Representation/
├── install_packages.R
├── pyproject.toml
├── uv.lock
├── .gitattributes
├── .gitignore
└── README.md
```

## Folder descriptions

### `Experiment1/`

Initial GEO/RMarkdown analysis workflow. This folder includes:

- `Experiment1.Rmd` - early analysis notebook for GEO expression data.
- `QC/` - quality-control outputs from `arrayQualityMetrics`, including PCA,
  density, MA, boxplot, heatmap, and related report assets.

This experiment establishes the core analysis pattern used later: load GEO data,
normalize expression values, inspect quality metrics, remove outliers where
needed, model disease/control contrasts, annotate probes, and compute
differential expression statistics.

### `Experiment2_GSE139384/`

Focused analysis of GEO dataset `GSE139384`. This folder includes:

- `Experiment2.Rmd` - main RMarkdown analysis workflow.
- `notebook.Rmd` - alternate/notebook-style version of the GSE139384 workflow.
- `GSE139384_DE_zscores.csv` - differential expression output with z-scores.
- `SAM_upregulated_genes.csv` and `SAM_downregulated_genes.csv` - SAM-derived
  significant gene sets.
- `upregulated_merged.csv` and `downregulated_merged.csv` - merged gene result
  tables.
- `GSE139384_boxplot.png`, `GSE139384_volcano.png`, and related plot outputs.
- `QC/` - array quality metrics and diagnostic plots.

### `Experiment3_FullAnalysis/`

Combined analysis and meta-analysis workspace for AD and LBD/DLB comparisons.
This is the main folder for cross-dataset synthesis. It includes:

- `Analysis.Rmd` - meta-analysis, pathway enrichment, overlap analysis, and
  final candidate gene selection workflow.
- `AD/` - AD dataset-specific analysis folders and preview notebook.
- `LBD/` - LBD dataset-specific analysis folders and preview notebook.
- `META_AD_allZ.csv` and `META_LBD_allZ.csv` - all-gene meta-analysis results.
- `META_AD_Top1000_Up.csv`, `META_AD_Top1000_Down.csv`,
  `META_LBD_Top1000_Up.csv`, and `META_LBD_Top1000_Down.csv` - top ranked
  disease-specific gene lists.
- `GSEA_AD_Top200.csv`, `GSEA_LBD_Top200.csv`, and
  `GSEA_AD_all_pathways.csv` - pathway enrichment outputs.
- `pan_neurodegenerative_pathways.csv` - shared pathway-level signals.
- `PROMISING_PAN_NEURODEGENERATIVE_GENES.csv` - prioritized shared candidate
  genes.
- `bubble_plot.png` and `PanNeurodegenerative_MetaVolcano.png` - summary
  figures.

The core analysis in this folder combines study-level gene statistics, evaluates
shared AD/LBD patterns, performs enrichment analysis with MSigDB gene sets, and
exports candidate gene/pathway summaries.

### `Experiment4_Reanalysis/`

Per-dataset reanalysis workspace for selected GEO datasets. Each dataset folder
contains an RMarkdown workflow, differential expression output, and plots.

Current dataset folders include:

- `GSE132903/`
- `GSE43490/`
- `GSE49036/`
- `GSE54282/`
- `GSE6834/Cerebellum/`
- `GSE6834/TemporalCortex/`
- `GSE7621/`

Typical outputs include:

- `<GSE_ID>.Rmd` - dataset-specific RMarkdown workflow.
- `<GSE_ID>_DE_results.csv` - differential expression results.
- `<GSE_ID>_boxplot.png` - expression distribution plot.
- `<GSE_ID>_volcano.png` - volcano plot.
- `QC/` - quality-control report files and diagnostic figures.

### `Experiment5_Representation/`

Final representation and reporting workspace. This folder collects curated AD
and LBD result tables, combines them into master datasets, and stores generated
static reports.

Important contents:

- `AD/` - AD TSV result tables by GEO accession.
- `LBD/` - LBD TSV result tables by GEO accession.
- `create_master_dataset.py` - combines all TSV files from `AD/` and `LBD/` into
  `master_dataset.tsv`, adding source dataset and disease labels.
- `filter_master_dataset.py` - removes sparse columns from `master_dataset.tsv`
  and writes `master_dataset_filtered.tsv`.
- `master_dataset.tsv` - combined AD/LBD representation dataset.
- `master_dataset_filtered.tsv` - filtered version of the master dataset.
- `META_*`, `GSEA_*`, and `PROMISING_*` CSV files - copied/curated final result
  tables for reporting.
- `gene_report/` and `promising_report/` - generated static reports.
- `config.yaml` and `promising_config.yaml` - report configuration files.

See `Experiment5_Representation/README.md` for the folder-specific usage notes.

## Main workflows

### 1. Individual dataset analysis

Most individual analyses are written as `.Rmd` files. They generally follow this
sequence:

1. Load GEO expression data and platform annotations.
2. Define case/control sample groups.
3. Remove missing values and normalize expression data.
4. Generate quality-control outputs.
5. Filter outlier samples and low-expression probes where needed.
6. Model differential expression with `limma`.
7. Apply surrogate variable analysis with `sva`.
8. Annotate probes to gene symbols / Entrez IDs.
9. Export z-scores, DE tables, and plots.

### 2. Meta-analysis and pathway analysis

`Experiment3_FullAnalysis/Analysis.Rmd` combines disease-specific result tables,
calculates meta-analytic rankings, runs pathway enrichment with `fgsea` and
`msigdbr`, and exports shared candidate genes and pathway summaries.

### 3. Final dataset assembly

`Experiment5_Representation/create_master_dataset.py` combines final AD and LBD
TSV tables into a single labeled master table. `filter_master_dataset.py` then
creates a reduced version by dropping columns that are too sparse.

## Setup

### R dependencies

Install R and Bioconductor dependencies from the repository root:

```sh
Rscript install_packages.R
```

The installer covers the packages used throughout the RMarkdown analyses,
including:

- CRAN/reporting packages: `dplyr`, `ggplot2`, `ggrepel`, `kableExtra`, `knitr`,
  `msigdbr`, `plotly`, `prettydoc`, `readr`, `reshape2`, `rmarkdown`, `samr`,
  and `tidyr`.
- Bioconductor packages: `AnnotationDbi`, `ArrayExpress`, `Biobase`,
  `EnhancedVolcano`, `GEOquery`, `arrayQualityMetrics`, `fgsea`, `hgu133a.db`,
  `illuminaHumanv4.db`, `limma`, `oligo`, `org.Hs.eg.db`, and `sva`.

### Python dependencies

Python helper scripts are managed with `uv`:

```sh
uv sync
```

The Experiment 5 scripts require `pandas`. The root Python project metadata also
records `numpy`, `scipy`, and `reportlab`.

## Reproducing outputs

### Render an RMarkdown analysis

From R or RStudio:

```r
rmarkdown::render("Experiment3_FullAnalysis/Analysis.Rmd")
```

Use the same pattern for individual experiment notebooks, for example:

```r
rmarkdown::render("Experiment2_GSE139384/Experiment2.Rmd")
```

### Rebuild the Experiment 5 master dataset

From the repository root:

```sh
python Experiment5_Representation/create_master_dataset.py
```

### Rebuild the filtered master dataset

```sh
python Experiment5_Representation/filter_master_dataset.py
```

## Data and output conventions

- `*.Rmd` files are source analysis notebooks.
- `QC/` folders contain generated quality-control reports and plots.
- `*_DE_results.csv` and `*_DE_zscores.csv` files contain differential
  expression outputs.
- `META_*` files contain meta-analysis outputs.
- `GSEA_*` files contain pathway enrichment outputs.
- `PROMISING_*` files contain prioritized final candidate genes.
- `master_dataset*.tsv` files are final combined representation datasets.

## Git and publishing notes

- `.gitignore` excludes local machine artifacts, RStudio session files, Python
  virtual environments, notebook caches, and generated HTML/JavaScript reports.
- `.gitattributes` configures `*.tsv` files for Git LFS. Install and initialize
  Git LFS before pushing the final repository if the TSV files are included.
- Large generated outputs should be reviewed before publishing. Keep source
  notebooks, final CSV/TSV result tables, and key figures; avoid committing local
  runtime environments or editor state.

## Suggested review before final submission

- Confirm each RMarkdown file runs on a clean machine after `Rscript
  install_packages.R`.
- Confirm Git LFS is enabled for large TSV files.
- Review `Experiment3_FullAnalysis/` and `Experiment5_Representation/` outputs
  as the main final-result folders.
- Check whether both `Experiment2_GSE139384/Experiment2.Rmd` and
  `Experiment2_GSE139384/notebook.Rmd` are needed, since they appear to cover the
  same dataset in different formats.
