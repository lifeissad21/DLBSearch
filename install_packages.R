#!/usr/bin/env Rscript

# Install R packages used by the analysis notebooks.
# Run from the repository root with:
#   Rscript install_packages.R

cran_packages <- c(
  "BiocManager",
  "dplyr",
  "ggplot2",
  "ggrepel",
  "kableExtra",
  "knitr",
  "msigdbr",
  "plotly",
  "prettydoc",
  "readr",
  "reshape2",
  "rmarkdown",
  "samr",
  "tidyr"
)

install_missing_cran <- function(packages) {
  missing <- packages[!packages %in% rownames(installed.packages())]
  if (length(missing) > 0) {
    install.packages(missing, repos = "https://cloud.r-project.org")
  }
}

install_missing_cran(cran_packages)

bioconductor_packages <- c(
  "AnnotationDbi",
  "ArrayExpress",
  "Biobase",
  "EnhancedVolcano",
  "GEOquery",
  "arrayQualityMetrics",
  "fgsea",
  "hgu133a.db",
  "illuminaHumanv4.db",
  "limma",
  "oligo",
  "org.Hs.eg.db",
  "sva"
)

BiocManager::install(
  bioconductor_packages,
  ask = FALSE,
  update = FALSE
)

message("Package installation complete.")
