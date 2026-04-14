"""
Evaluate accuracy of Gemini predictions against ground truth.
Assumes a CSV file with columns: product_id, product_name, description, image_path, ground_truth_tags (comma-separated)
"""

import csv
import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.app.services.gemini_service import GeminiService

async def evaluate(csv_path: str):
    gemini = GeminiService()
    total = 0
    correct = 0
    with open(csv_path, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            total += 1
            gt_tags = set(row['ground_truth_tags'].split(','))
            pred_tags = await gemini.get_tags_from_image_and_text(
                image_path=row['image_path'],
                product_name=row['product_name'],
                product_description=row['description']
            )
            # Compute intersection over union or simple accuracy
            intersection = len(gt_tags.intersection(set(pred_tags)))
            union = len(gt_tags.union(set(pred_tags)))
            if union > 0:
                iou = intersection / union
                if iou >= 0.5:  # threshold for "correct"
                    correct += 1
    accuracy = correct / total
    print(f"Accuracy (IoU >= 0.5): {accuracy*100:.2f}%")

if __name__ == "__main__":
    asyncio.run(evaluate("ground_truth.csv"))