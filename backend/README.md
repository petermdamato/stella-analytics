# Stella Analytics Map Dash Backend
This directory contains the backend code for the Stella Analytics Map Dash. It is hosted on Google Cloud Run.

## Deploying to Cloud Run

### First Time Setup (only needs to be done once)
1. Install Google Cloud CLI if you haven't already.
Visit https://cloud.google.com/sdk/docs/install for installation instructions.

2. Initialize gcloud and set your project.
    ```bash
    gcloud init
    ```

### Deployment

1. Build and push the container.
    ```bash
    cd backend
    gcloud builds submit --tag gcr.io/animated-subset-418715/stella-analytics-map-dash-js-backend
    ```

2. Deploy to Cloud Run.
    ```bash
    gcloud run deploy stella-analytics-map-dash-js-backend \
        --image gcr.io/animated-subset-418715/stella-analytics-map-dash-js-backend \
        --platform managed \
        --region us-east4 \
        --allow-unauthenticated \
        --timeout 100
    ```