"""
CURA Vision — Training Script
==============================

Trains an EfficientNet-B0 classifier on medical images and saves
the best checkpoint to ../models/best_model.pt

Supported datasets (pass --dataset flag):
  - chest   : NIH ChestX-ray14  (https://nihcc.app.box.com/v/ChestXray-NIHCC)
  - skin    : ISIC 2019/2020     (https://www.isic-archive.com/downloads)
  - mri     : BraTS 2021         (https://www.med.upenn.edu/cbica/brats/)
  - eye     : APTOS 2019         (https://www.kaggle.com/c/aptos2019-blindness-detection)

Usage:
  python train.py --dataset chest --data-dir /path/to/data --epochs 30

Requirements (install via pip):
  pip install torch torchvision timm scikit-learn matplotlib tqdm pillow
"""

import argparse
import json
import logging
import os
import time
from pathlib import Path

import torch
import torch.nn as nn
from torch.optim import Adam
from torch.optim.lr_scheduler import CosineAnnealingLR
from torch.utils.data import DataLoader, random_split
from torchvision import datasets, transforms
from torchvision.models import efficientnet_b0, EfficientNet_B0_Weights

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

# ── Class lists must match engine.py CLASSES ──────────────────────────────────
DATASET_CLASSES = {
    "chest":   ["Normal", "Pneumonia", "Pleural Effusion", "Cardiomegaly", "Atelectasis"],
    "skin":    ["Benign", "Malignant Melanoma", "Basal Cell Carcinoma", "Eczema", "Psoriasis"],
    "mri":     ["Normal", "Tumor", "Haemorrhage", "Ischaemic Stroke", "Lesion"],
    "eye":     ["Normal", "Diabetic Retinopathy", "Glaucoma", "Macular Degeneration", "Cataract"],
}

ROOT_DIR    = Path(__file__).parent.parent
MODELS_DIR  = ROOT_DIR / "models"
MODELS_DIR.mkdir(exist_ok=True)


# ── Data augmentation ─────────────────────────────────────────────────────────
TRAIN_TRANSFORMS = transforms.Compose([
    transforms.Resize((256, 256)),
    transforms.RandomCrop(224),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(15),
    transforms.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.1),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])

VAL_TRANSFORMS = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
])


def build_model(num_classes: int, freeze_backbone: bool = True) -> nn.Module:
    """EfficientNet-B0 with pretrained ImageNet weights, new classification head."""
    model = efficientnet_b0(weights=EfficientNet_B0_Weights.DEFAULT)
    if freeze_backbone:
        for param in model.features.parameters():
            param.requires_grad = False
    in_features = model.classifier[1].in_features
    model.classifier = nn.Sequential(
        nn.Dropout(p=0.4),
        nn.Linear(in_features, 256),
        nn.ReLU(),
        nn.Dropout(p=0.2),
        nn.Linear(256, num_classes),
    )
    return model


def train_epoch(model, loader, criterion, optimizer, device):
    model.train()
    total_loss, correct, n = 0.0, 0, 0
    for imgs, labels in loader:
        imgs, labels = imgs.to(device), labels.to(device)
        optimizer.zero_grad()
        logits = model(imgs)
        loss   = criterion(logits, labels)
        loss.backward()
        optimizer.step()
        total_loss += loss.item() * len(labels)
        correct    += (logits.argmax(1) == labels).sum().item()
        n          += len(labels)
    return total_loss / n, correct / n


@torch.no_grad()
def eval_epoch(model, loader, criterion, device):
    model.eval()
    total_loss, correct, n = 0.0, 0, 0
    for imgs, labels in loader:
        imgs, labels = imgs.to(device), labels.to(device)
        logits = model(imgs)
        loss   = criterion(logits, labels)
        total_loss += loss.item() * len(labels)
        correct    += (logits.argmax(1) == labels).sum().item()
        n          += len(labels)
    return total_loss / n, correct / n


def main():
    parser = argparse.ArgumentParser(description="CURA Vision Training")
    parser.add_argument("--dataset",    required=True,  choices=list(DATASET_CLASSES.keys()), help="Dataset type")
    parser.add_argument("--data-dir",   required=True,  help="Root of ImageFolder-structured dataset")
    parser.add_argument("--epochs",     type=int,   default=30,   help="Total training epochs")
    parser.add_argument("--batch-size", type=int,   default=32,   help="Batch size")
    parser.add_argument("--lr",         type=float, default=1e-3, help="Initial learning rate")
    parser.add_argument("--val-split",  type=float, default=0.2,  help="Validation fraction")
    parser.add_argument("--unfreeze-at",type=int,   default=10,   help="Epoch to unfreeze backbone")
    parser.add_argument("--workers",    type=int,   default=4,    help="DataLoader workers")
    args = parser.parse_args()

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    logger.info("Device: %s", device)

    class_names = DATASET_CLASSES[args.dataset]
    num_classes  = len(class_names)

    # ── Dataset ───────────────────────────────────────────────────────────────
    full_dataset = datasets.ImageFolder(args.data_dir, transform=TRAIN_TRANSFORMS)
    n_val        = int(len(full_dataset) * args.val_split)
    n_train      = len(full_dataset) - n_val
    train_ds, val_ds = random_split(full_dataset, [n_train, n_val])
    val_ds.dataset   = datasets.ImageFolder(args.data_dir, transform=VAL_TRANSFORMS)

    train_loader = DataLoader(train_ds, batch_size=args.batch_size, shuffle=True,
                              num_workers=args.workers, pin_memory=True)
    val_loader   = DataLoader(val_ds,   batch_size=args.batch_size, shuffle=False,
                              num_workers=args.workers, pin_memory=True)

    logger.info("Train: %d  Val: %d  Classes: %s", n_train, n_val, class_names)

    # ── Model + training objects ──────────────────────────────────────────────
    model     = build_model(num_classes, freeze_backbone=True).to(device)
    criterion = nn.CrossEntropyLoss(label_smoothing=0.1)
    optimizer = Adam(filter(lambda p: p.requires_grad, model.parameters()), lr=args.lr)
    scheduler = CosineAnnealingLR(optimizer, T_max=args.epochs)

    best_val_acc = 0.0
    history      = []

    for epoch in range(1, args.epochs + 1):
        # Unfreeze backbone at epoch unfreeze_at for fine-tuning
        if epoch == args.unfreeze_at:
            logger.info("Epoch %d: unfreezing backbone for fine-tuning", epoch)
            for param in model.features.parameters():
                param.requires_grad = True
            optimizer = Adam(model.parameters(), lr=args.lr * 0.1)
            scheduler = CosineAnnealingLR(optimizer, T_max=args.epochs - epoch)

        t0 = time.time()
        train_loss, train_acc = train_epoch(model, train_loader, criterion, optimizer, device)
        val_loss,   val_acc   = eval_epoch(model, val_loader,   criterion, device)
        scheduler.step()
        elapsed = time.time() - t0

        row = dict(epoch=epoch, train_loss=round(train_loss, 4),
                   train_acc=round(train_acc, 4), val_loss=round(val_loss, 4),
                   val_acc=round(val_acc, 4))
        history.append(row)
        logger.info("Ep %3d/%d  train_loss=%.4f  train_acc=%.4f  val_loss=%.4f  val_acc=%.4f  %.1fs",
                    epoch, args.epochs, train_loss, train_acc, val_loss, val_acc, elapsed)

        if val_acc > best_val_acc:
            best_val_acc = val_acc
            checkpoint   = dict(
                epoch=epoch,
                model_state_dict=model.state_dict(),
                optimizer_state_dict=optimizer.state_dict(),
                val_acc=val_acc,
                class_names=class_names,
                dataset=args.dataset,
            )
            torch.save(checkpoint, MODELS_DIR / "best_model.pt")
            logger.info("  ✓ New best saved (val_acc=%.4f)", val_acc)

    # Save history
    hist_path = MODELS_DIR / f"history_{args.dataset}.json"
    with open(hist_path, "w") as f:
        json.dump(history, f, indent=2)
    logger.info("Training complete. Best val_acc=%.4f. History → %s", best_val_acc, hist_path)


if __name__ == "__main__":
    main()
