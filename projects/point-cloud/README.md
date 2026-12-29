# Point-cloud projects

Scan-to-BIM project images are grouped by building type and project sample. Commercial outputs are Autodesk Revit models; residential outputs are Graphisoft Archicad models. Each sample folder keeps its point-cloud reference and model output together.

```text
point-cloud/
├── commercial/
│   ├── point-cloud-view-01.png
│   ├── point-cloud-view-02.png
│   ├── revit-model-view-01.png
│   └── revit-model-view-02.png
└── residential/
    ├── sample-01/
    │   ├── point-cloud.png
    │   └── archicad-model.png
    ├── sample-02/
    ├── sample-03/
    └── sample-04/
```

## Categories

- **Commercial · Autodesk Revit:** model from point-cloud data, create families, perform model QA/QC, then transmit the model for submission.
- **Residential · Graphisoft Archicad:** four samples, each with a point-cloud reference and Archicad model output. Tasks include modeling, cast-in-place elements, model QA/QC, and using Save As to prepare the model for submission.

The attached Point Cloud Optimization deck labels the paired views as point-cloud references and 3D model outputs, with an additional model-overlay view. Residential folders use sample numbers because project names and locations were not supplied. When adding a project, place its screenshots in a matching category folder and update the image paths in `index.html`.
