# Stella Analytics Map Dash JS

This repo contains the code for the Stella Analytics Javascript Map Dashboard, both frontend and backend together.

## Running the Dashboard Locally for Local Development

There are two ways to run the dashboard locally:

1. Run the Frontend and Backend Together
2. Run the Frontend and Backend Separately

### Run the Frontend and Backend Separately (recommended)

1. To run the frontend, navigate to `frontend/`, run `yarn` to install dependencies, then run `yarn start`.

2. To run the backend, navigate to `backend/`, run `yarn` to install dependencies, then run `yarn start`.

### Run the Frontend and Backend Together

After cloning/downloading the repo, run `yarn` to get all necessary packages added. Then, run `yarn start`.

This runs the app in the development mode. Currently the app deploys a node server over the port 8080 to connect to BigQuery.

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

The page will reload when you make most changes after saving the code.

## Notes on Development and Configuration

### Editing thresholds

You can set the minimum, maximum and step size for each metric filter slider by using the `config.json` folder and setting the values.
