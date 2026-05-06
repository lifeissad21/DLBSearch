# Experiment 5 Representation

This folder contains curated AD and LBD result tables and scripts used to build
the combined representation dataset.

## Contents

- `AD/` - AD TSV result tables by GEO accession.
- `LBD/` - LBD TSV result tables by GEO accession.
- `create_master_dataset.py` - combines all TSV files in `AD/` and `LBD/` into
  `master_dataset.tsv` with source dataset and disease labels.
- `filter_master_dataset.py` - removes columns from `master_dataset.tsv` that are
  below the configured non-null threshold and writes
  `master_dataset_filtered.tsv`.
- `*_Top1000_*.csv`, `*_allZ.csv`, and `GSEA_*` - meta-analysis and enrichment
  outputs used by the reports.
- `gene_report/` and `promising_report/` - generated static report directories.

## Usage

From the repository root:

```sh
python Experiment5_Representation/create_master_dataset.py
python Experiment5_Representation/filter_master_dataset.py
```
