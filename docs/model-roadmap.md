# DermaAI model roadmap

The current application is a frontend prototype with browser-side scan orchestration and simulated analytics. It is not a medically validated model.

## Datasets worth evaluating

- DermaCon-IN: recent Indian dermatology dataset described in arXiv 2506.06099 with 5,450 images from 3,002 patients across South India and 245 diagnoses.
- SCIN: Google skin-condition image dataset with broad tone diversity and a custom data-use license.
- DDI: Stanford Diverse Dermatology Images benchmark used to audit robustness across diverse skin tones.
- Fitzpatrick17k: widely cited tone-aware dermatology dataset, but dataset quality concerns were discussed in a 2025 Scientific Data paper.

## Why a 95% claim is not honest yet

- Accuracy depends on the exact task: acne grading, pigmentation detection, tone classification, and product recommendation are different problems.
- Dermatology models should be evaluated with condition-specific metrics, calibration, and fairness slices, not a single headline number.
- Indian-skin coverage, label quality, camera variation, and clinical validation matter more than hitting an arbitrary training score.

## Credible next steps

1. Select a narrow task such as acne severity or pigmentation classification.
2. Confirm dataset licensing and whether commercial use is allowed.
3. Build a reproducible training pipeline with train/validation/test splits separated by patient, not image.
4. Report balanced accuracy, AUROC, sensitivity, specificity, and performance by skin-tone subgroup.
5. Only surface model outputs in product areas that match the validated task.
