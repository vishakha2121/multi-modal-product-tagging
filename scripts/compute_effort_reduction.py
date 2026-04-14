"""
Simulate effort reduction based on manual tagging time vs AI-assisted time.
"""

def compute_reduction(manual_time_per_product=30, ai_time_per_product=12):
    reduction = ((manual_time_per_product - ai_time_per_product) / manual_time_per_product) * 100
    print(f"Manual time: {manual_time_per_product}s, AI-assisted time: {ai_time_per_product}s")
    print(f"Effort reduction: {reduction:.1f}%")
    return reduction

if __name__ == "__main__":
    compute_reduction()