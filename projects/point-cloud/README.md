# Point-cloud projects

Scan-to-BIM project images are grouped by building type and project sample. Each sample folder keeps its point-cloud comparison and Revit model together.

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
    │   └── revit-model.png
    ├── sample-02/
    ├── sample-03/
    └── sample-04/
```

## Categories

- **Commercial:** one multi-view building survey with two Revit model views and two model/point-cloud views.
- **Residential:** four samples; each has a point-cloud view and a Revit model view.

Residential folders use sample numbers because project names and locations were not supplied. When adding a project, place its screenshots in a matching category folder and update the image paths in `index.html`.
