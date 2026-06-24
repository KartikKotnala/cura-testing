"""
CURA Vision — Model Evaluation & Export
=========================================

Loads the saved best_model.pt, evaluates on a test set, and prints
a full classification report (precision, recall, F1 per class).

Usage:
  python evaluate.py --dataset chest --data-dir /path/to/test_data

The test data directory must be an ImageFolder structure:
  test_data/
    Normal/
    Pneumonia/
    ...
"""

import argparse
import json
import logging
from pathlib import Path

import numpy as np
import torch
from torch.utils.data import DataLoader
from torchvision import datasets, transforms
from torchvision.models import efficientnet_b0
from sklearn.metrics import classification_report, confusion_matrix

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

ROOT_DIR   = Path(__file__).parent.parent
MODEL_PATH = ROOT_DIR / "models" / "best_model.pt"

VAL_TRANSFORMS = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])


def load_model(num_classes: int, device: torch.device):
    model = efficientnet_b0(weights=None)
    model.classifier[1] = torch.nn.Linear(model.classifier[1].in_features, num_classes)
    checkpoint = torch.load(MODEL_PATH, map_location=device)
    state_dict = checkpoint.get("model_state_dict", checkpoint)
    model.load_state_dict(state_dict, strict=False)
    model.to(device)
    model.eval()
    return model, checkpoint.get("class_names", [])


def main():
    parser = argparse.ArgumentParser(description="CURA Vision Evaluation")
    parser.add_argument("--data-dir",   required=True, help="Root of test ImageFolder")
    parser.add_argument("--batch-size", type=int, default=32)
    parser.add_argument("--workers",    type=int, default=4)
    args = parser.parse_args()

    device   = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    test_ds  = datasets.ImageFolder(args.data_dir, transform=VAL_TRANSFORMS)
    loader   = DataLoader(test_ds, batch_size=args.batch_size,
                          shuffle=False, num_workers=args.workers)

    num_classes = len(test_ds.classes)
    model, class_names = load_model(num_classes, device)
    if not class_names:
        class_names = test_ds.classes
    logger.info("Classes: %s", class_names)

    all_preds, all_labels = [], []
    with torch.no_grad():
        for imgs, labels in loader:
            imgs = imgs.to(device)
            logits = model(imgs)
            preds  = logits.argmax(1).cpu().numpy()
            all_preds.extend(preds)
            all_labels.extend(labels.numpy())

    print("\n=== Classification Report ===")
    print(classification_report(all_labels, all_preds, target_names=class_names, digits=4))
    print("=== Confusion Matrix ===")
    cm = confusion_matrix(all_labels, all_preds)
    print(cm)

    # Save report
    report = classification_report(all_labels, all_preds,
                                   target_names=class_names, output_dict=True)
    out_path = ROOT_DIR / "models" / "eval_report.json"
    with open(out_path, "w") as f:
        json.dump(report, f, indent=2)
    logger.info("Report saved to %s", out_path)


if __name__ == "__main__":
    main()
