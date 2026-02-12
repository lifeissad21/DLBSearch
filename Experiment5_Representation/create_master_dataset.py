#!/usr/bin/env python3
"""
Script to combine all TSV files from AD and LBD folders into a single master dataset.
Adds columns for GSE_ID and Disease_Type to track the origin of each row.
"""

import pandas as pd
from pathlib import Path

def create_master_dataset():
    """Combine all TSV files from AD and LBD folders with data tagging."""
    
    # Define base directory and output file
    base_dir = Path(__file__).parent
    output_file = base_dir / "master_dataset.tsv"
    
    # Initialize list to store dataframes
    all_dfs = []
    
    # Process AD folder
    ad_dir = base_dir / "AD"
    if ad_dir.exists():
        for tsv_file in sorted(ad_dir.glob("*.tsv")):
            print(f"Processing {tsv_file.name}...")
            try:
                df = pd.read_csv(tsv_file, sep='\t')
                # Extract GSE ID from filename (e.g., GSE106241.tsv -> GSE106241)
                gse_id = tsv_file.stem
                df['GSE_ID'] = gse_id
                df['Disease_Type'] = 'AD'
                all_dfs.append(df)
                print(f"  Added {len(df)} rows from {gse_id}")
            except Exception as e:
                print(f"  Error processing {tsv_file.name}: {e}")
    
    # Process LBD folder
    lbd_dir = base_dir / "LBD"
    if lbd_dir.exists():
        for tsv_file in sorted(lbd_dir.glob("*.tsv")):
            # Skip main.py if it exists in LBD folder
            if tsv_file.name == "main.py":
                continue
            print(f"Processing {tsv_file.name}...")
            try:
                df = pd.read_csv(tsv_file, sep='\t')
                # Extract GSE ID from filename
                gse_id = tsv_file.stem
                df['GSE_ID'] = gse_id
                df['Disease_Type'] = 'LBD'
                all_dfs.append(df)
                print(f"  Added {len(df)} rows from {gse_id}")
            except Exception as e:
                print(f"  Error processing {tsv_file.name}: {e}")
    
    # Combine all dataframes
    if all_dfs:
        print(f"\nCombining {len(all_dfs)} datasets...")
        master_df = pd.concat(all_dfs, ignore_index=True)
        
        # Reorder columns to put GSE_ID and Disease_Type at the beginning
        cols = master_df.columns.tolist()
        cols.remove('GSE_ID')
        cols.remove('Disease_Type')
        master_df = master_df[['GSE_ID', 'Disease_Type'] + cols]
        
        # Save to TSV
        master_df.to_csv(output_file, sep='\t', index=False)
        
        print(f"\n✓ Master dataset created: {output_file}")
        print(f"  Total rows: {len(master_df):,}")
        print(f"  Total columns: {len(master_df.columns)}")
        print(f"\nDataset counts by disease type:")
        print(master_df['Disease_Type'].value_counts())
        print(f"\nDataset counts by GSE ID:")
        print(master_df['GSE_ID'].value_counts().sort_index())
    else:
        print("No TSV files found to process.")

if __name__ == "__main__":
    create_master_dataset()
