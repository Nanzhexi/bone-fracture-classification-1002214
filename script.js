const config = [
  ["model_name", "efficientnet_b3"],
  ["img_size", "300"],
  ["batch_size", "32"],
  ["num_epochs", "30"],
  ["lr", "1e-4"],
  ["weight_decay", "1e-4"],
  ["n_folds", "10"],
  ["patience", "7"],
];

const pipeline = [
  {
    title: "Load image folders",
    body: "ImageFolder is extended to accept PNG, JPG, JPEG, BMP, TIFF, TIF, and WEBP inputs.",
  },
  {
    title: "Build transforms",
    body: "Training uses resize, flips, rotation, color jitter, affine shift, tensor conversion, and ImageNet normalization.",
  },
  {
    title: "Split 10 folds",
    body: "StratifiedKFold keeps class balance across validation folds and uses seed 42 for reproducibility.",
  },
  {
    title: "Train EfficientNet-B3",
    body: "Each fold uses weighted sampling, AdamW, cosine annealing, label smoothing, gradient clipping, and early stopping.",
  },
  {
    title: "Export evidence",
    body: "Evaluation produces tables, figures, Grad-CAM review, confusion analysis, and a JSON summary.",
  },
];

const outputs = [
  {
    type: "tables",
    title: "Per-fold metrics",
    file: "table1_per_fold.csv",
    body: "Accuracy, balanced accuracy, macro and weighted F1, AUC, kappa, MCC, and fold time.",
  },
  {
    type: "tables",
    title: "10-fold summary",
    file: "table2_summary.csv",
    body: "Mean, standard deviation, min, max, and 95 percent confidence interval for core metrics.",
  },
  {
    type: "figures",
    title: "Confusion matrix",
    file: "fig1_confusion_matrix.png / .pdf",
    body: "Raw-count and normalized confusion matrices for the complete cross-validation prediction set.",
  },
  {
    type: "tables",
    title: "Per-class diagnostics",
    file: "table3_per_class_metrics.csv",
    body: "Sensitivity, specificity, PPV, NPV, F1-score, and class-wise AUC-ROC.",
  },
  {
    type: "figures",
    title: "ROC and PR curves",
    file: "fig2_roc_pr_curves.png / .pdf",
    body: "One-vs-rest ROC curves plus precision-recall curves across fracture classes.",
  },
  {
    type: "figures",
    title: "Per-class bar chart",
    file: "fig3_per_class_metrics.png / .pdf",
    body: "Visual comparison of sensitivity, specificity, precision, F1, and AUC by class.",
  },
  {
    type: "figures",
    title: "Fold distribution",
    file: "fig4_fold_boxplot.png / .pdf",
    body: "Boxplots for cross-validation metric stability across all folds.",
  },
  {
    type: "figures",
    title: "Grad-CAM panel",
    file: "fig5_gradcam.png / .pdf",
    body: "Representative Grad-CAM overlays for visual inspection of model attention.",
  },
  {
    type: "model",
    title: "Last-fold checkpoint",
    file: "best_model_last_fold.pth",
    body: "Model state dictionary, class names, and experiment configuration from the final fold.",
  },
  {
    type: "model",
    title: "Experiment summary",
    file: "full_results.json",
    body: "Machine-readable experiment metadata, overall metrics, confidence intervals, and per-class AUC.",
  },
];

const snippets = {
  config: `CFG = {
    'model_name'  : 'efficientnet_b3',
    'img_size'    : 300,
    'batch_size'  : 32,
    'num_epochs'  : 30,
    'lr'          : 1e-4,
    'weight_decay': 1e-4,
    'n_folds'     : 10,
    'num_workers' : 2,
    'seed'        : 42,
    'patience'    : 7,
}

DEVICE = 'cuda' if torch.cuda.is_available() else 'cpu'
torch.manual_seed(CFG['seed'])
np.random.seed(CFG['seed'])`,
  dataset: `class MultiExtImageFolder(ImageFolder):
    def is_valid_file(self, path):
        return pathlib.Path(path).suffix.lower() in IMG_EXTS

class TransformSubset(Dataset):
    def __init__(self, dataset, indices, transform):
        self.dataset = dataset
        self.indices = indices
        self.transform = transform

    def __getitem__(self, idx):
        path, label = self.dataset.samples[self.indices[idx]]
        img = Image.open(path).convert('RGB')
        if self.transform:
            img = self.transform(img)
        return img, label`,
  training: `for fold, (train_idx, val_idx) in enumerate(skf.split(np.zeros(N), all_targets)):
    train_labels = all_targets[train_idx]
    cls_count = np.array([(train_labels == i).sum() for i in range(num_classes)])
    w = 1.0 / np.maximum(cls_count, 1)
    sample_w = torch.tensor([w[l] for l in train_labels], dtype=torch.float)
    sampler = WeightedRandomSampler(sample_w, len(sample_w), replacement=True)

    model = timm.create_model(CFG['model_name'], pretrained=True,
                              num_classes=num_classes).to(DEVICE)
    criterion = nn.CrossEntropyLoss(weight=cw, label_smoothing=0.1)
    optimizer = torch.optim.AdamW(model.parameters(), lr=CFG['lr'],
                                  weight_decay=CFG['weight_decay'])
    scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(
        optimizer, T_max=CFG['num_epochs'], eta_min=1e-6)`,
  evaluation: `df_folds.to_csv(os.path.join(OUTPUT_PATH, 'table1_per_fold.csv'), index=False)
df_summary.to_csv(os.path.join(OUTPUT_PATH, 'table2_summary.csv'), index=False)

cm = confusion_matrix(all_fold_labels, all_fold_preds)
cm_normalized = cm.astype('float') / cm.sum(axis=1, keepdims=True)
plt.savefig(os.path.join(OUTPUT_PATH, 'fig1_confusion_matrix.png'),
            dpi=300, bbox_inches='tight')

summary = {
    'experiment': {'model': CFG['model_name'], 'dataset_total': N,
                   'num_classes': num_classes, 'validation': 'Stratified 10-Fold CV'},
    'overall_metrics': {'accuracy': round(overall_acc, 4),
                        'balanced_accuracy': round(overall_bal_acc, 4),
                        'f1_macro': round(overall_f1_ma, 4),
                        'auc_roc_macro': round(overall_auc, 4)}
}
with open(os.path.join(OUTPUT_PATH, 'full_results.json'), 'w') as f:
    json.dump(summary, f, indent=2, ensure_ascii=False)`,
};

function renderConfig() {
  const grid = document.querySelector("#configGrid");
  grid.innerHTML = config
    .map(([label, value]) => `<div class="config-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}

function renderTimeline() {
  const container = document.querySelector("#timeline");
  container.innerHTML = pipeline
    .map(
      (item, index) => `
        <article class="timeline-step">
          <span class="step-index">${String(index + 1).padStart(2, "0")}</span>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderOutputs(filter = "all") {
  const grid = document.querySelector("#outputGrid");
  const selected = filter === "all" ? outputs : outputs.filter((item) => item.type === filter);
  grid.innerHTML = selected
    .map(
      (item) => `
        <article class="output-card" data-type="${item.type}">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <span class="file-pill">${item.file}</span>
        </article>
      `
    )
    .join("");
}

function bindFilters() {
  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");
      renderOutputs(button.dataset.filter);
    });
  });
}

function setCode(key) {
  document.querySelector("#codeBlock").textContent = snippets[key];
}

function bindCodeTabs() {
  document.querySelectorAll(".code-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".code-tab").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");
      setCode(button.dataset.code);
    });
  });
}

renderConfig();
renderTimeline();
renderOutputs();
bindFilters();
bindCodeTabs();
setCode("config");
