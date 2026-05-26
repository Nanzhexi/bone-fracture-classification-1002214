# Bone Fracture 10-Class Classification Webpage

Static GitHub Pages site generated from the local notebook. The page summarizes the
EfficientNet-B3 10-fold cross-validation workflow, expected evaluation artifacts,
and representative code blocks without inventing metric values that were not present
in the notebook output.

## Files

- `index.html` - static webpage
- `styles.css` - responsive page styling
- `script.js` - small client-side rendering and tab/filter interactions
- `assets/radiology-hero.png` - generated hero image for the page
- `.github/workflows/pages.yml` - GitHub Pages deployment workflow

## Publish

After creating a GitHub repository, push this folder:

```powershell
git remote add origin <your-github-repo-url>
git push -u origin main
```

The included workflow deploys the root folder to GitHub Pages on each push to
`main`.
