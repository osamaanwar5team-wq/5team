# Antigravity React WordPress Theme

This folder contains the structure for a **React-Powered WordPress Theme** (Option A).
Because Node.js (`npm`) is not available on this local Windows machine to build the React files directly, you need to run the build in the environment where your app is hosted (e.g., Replit).

## How to use this theme:

1. **Build your React app:**
   In your Replit console or wherever Node.js is installed for this project, run:
   ```bash
   npm run build
   ```
   This will create a `dist/public` folder containing your compiled JS, CSS, and HTML assets.

2. **Move the Built Assets into this Theme:**
   Copy the entire `dist/public` folder and place it directly inside this `wp-theme` folder. The structure should end up looking like this:
   ```
   wp-theme/
     ├── style.css
     ├── index.php
     ├── functions.php
     ├── README.md
     └── dist/
         └── public/
             ├── index.html
             └── assets/
                 ├── index-xxxx.js
                 └── index-xxxx.css
   ```

3. **Install the Theme in WordPress:**
   - Zip the entire `wp-theme` folder (you can rename it to `5-team-theme.zip` if you want).
   - Go to your WordPress Dashboard -> **Appearance** -> **Themes** -> **Add New** -> **Upload Theme**.
   - Upload the ZIP file and activate it.
   
4. **HTML Demo:**
   If you just want the "HTML demo" to view the site statically, the `dist/public` folder generated in Step 1 *is* your HTML static copy! You can zip that folder and host it on any static server or open it through a local HTTP server.
