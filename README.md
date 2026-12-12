# Revise: revision tracker

Add a problem, pick Shaky / Okay / Solid, and it comes back in 1 / 4 / 7 days (change the gaps under Intervals).
Export the revision days to your calendar as an .ics file.

## Run it on your computer (data saved in data.json)

    node server.js
    # open http://localhost:3000

## Host it on GitHub Pages (data saved in your browser)

1. Create a GitHub repo and push these files to the `main` branch.
2. In the repo go to Settings > Pages and set Source to "GitHub Actions".
3. The workflow in `.github/workflows/pages.yml` deploys `index.html`. Your site appears at
   `https://<your-username>.github.io/<repo-name>/` after the run finishes (Actions tab).

On Pages there is no server, so progress lives in that browser's storage. It does not sync between devices.
Use "Download backup" on one device and "Import backup" on another to move it.
The site itself is public on a free account, but your problem list is not: it never leaves your browser.
