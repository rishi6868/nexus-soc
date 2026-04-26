<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1YkMc-s-f-fy6YOHMDi4lCp_W12yLSd6v

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

For the backend 
ASCAD dataset
1. Download the [ASCAD dataset](https://ascad.readthedocs.io/en/latest/).
2. Unzip the dataset and place the `ASCAD` folder in the root of this project.
3. Update the `DATASET_PATH` in `.env.local` to point to the location of the `ASCAD` folder.
4. Run the backend server:
   python -m uvicorn api:app --reload