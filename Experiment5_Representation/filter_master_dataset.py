#!/usr/bin/env python3
"""Filter sparse columns from the Experiment 5 master dataset."""

from pathlib import Path

import pandas as pd


def summarize_non_nulls(df: pd.DataFrame) -> pd.DataFrame:
    """Return per-column non-null counts and percentages for a DataFrame."""

    total_rows = len(df)
    non_null_counts = df.notna().sum()
    percent_non_null = (non_null_counts / total_rows * 100).round(2)

    return pd.DataFrame(
        {
            "column": non_null_counts.index,
            "non_null_count": non_null_counts.values,
            "total_rows": total_rows,
            "percent_non_null": percent_non_null.values,
        }
    )


def drop_sparse_columns(
    df: pd.DataFrame,
    min_non_null_ratio: float = 0.5,
) -> tuple[pd.DataFrame, pd.Index]:
    """Drop columns with a non-null ratio below the threshold."""

    non_null_ratio = df.notna().mean()
    keep_mask = non_null_ratio >= min_non_null_ratio
    clean_df = df.loc[:, keep_mask]
    dropped_columns = df.columns[~keep_mask]
    return clean_df, dropped_columns


def main() -> None:
    base_dir = Path(__file__).parent
    input_path = base_dir / "master_dataset.tsv"
    output_path = base_dir / "master_dataset_filtered.tsv"
    threshold = 0.5

    data = pd.read_csv(input_path, sep="\t")

    print("Non-null summary (original dataset):")
    print(summarize_non_nulls(data))

    cleaned_data, dropped = drop_sparse_columns(data, min_non_null_ratio=threshold)
    print(
        f"\nDropped {len(dropped)} column(s) below "
        f"{int(threshold * 100)}% non-null: {list(dropped)}"
    )

    print("\nNon-null summary (filtered dataset):")
    print(summarize_non_nulls(cleaned_data))

    cleaned_data.to_csv(output_path, sep="\t", index=False)
    print(
        f"\nSaved filtered dataset to {output_path} "
        f"with {cleaned_data.shape[1]} columns."
    )


if __name__ == "__main__":
    main()
