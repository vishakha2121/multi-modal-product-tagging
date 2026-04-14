# API Endpoints

Base URL: `http://localhost:8000`

## Products
- `GET /products/` – List all products
- `POST /products/` – Create product (body: `{"name": "...", "description": "..."}`)
- `GET /products/{id}` – Get single product
- `PUT /products/{id}` – Update product
- `DELETE /products/{id}` – Delete product
- `POST /products/{id}/tags/{tag_id}` – Assign tag
- `DELETE /products/{id}/tags/{tag_id}` – Remove tag

## Tags
- `GET /tags/` – List all tags
- `POST /tags/` – Create tag (body: `{"name": "..."}`)
- `GET /tags/{id}` – Get tag
- `PUT /tags/{id}` – Update tag
- `DELETE /tags/{id}` – Delete tag

## Prediction
- `POST /predict/` – Multi‑modal tagging  
  Form-data: `product_name`, `product_description` (optional), `image` (file)

## Dashboard
- `GET /dashboard/stats` – Counts of products, tags, assignments
- `GET /dashboard/accuracy-effort` – Returns `tag_accuracy_percent` and `manual_effort_reduction_percent`