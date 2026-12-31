# Workout Logger

A workout tracker that lives on your phone. No account, no server, works offline.
Your workouts are stored only on your phone. They are never uploaded to GitHub. The app also keeps a safety copy each day for a week (Settings > Go back to an earlier copy). Those copies are on the phone too, so still export a backup now and then.

## Put it online (about 10 minutes, on your computer)

1. **Unzip** `workout-logger.zip`. On Windows, right-click it and choose **Extract All**.
2. **Sign in to GitHub** at https://github.com, or make a free account. Verify your email address, because GitHub Pages needs it.
3. **Make a repository** (a folder on GitHub) at https://github.com/new
   - Repository name: `workout`
   - Visibility: **Public**. Free accounts can only use GitHub Pages with public repositories.
   - Turn **Add README** on.
   - Click **Create repository**.
4. **Upload the files.** Click **Add file**, then **Upload files**. Open the unzipped folder, select every file inside it, and drag them onto the page. Drag the files, not the folder. Then click **Commit changes**.
5. **Turn on the website.** In the repository, click **Settings**, then **Pages** in the left sidebar. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**
   - Click **Save**.
6. **Wait a few minutes** (it can take up to 10), then refresh that page. Your address is
   `https://YOUR-GITHUB-NAME.github.io/workout/`

## Put it on your phone

1. Open that address in **Chrome** on your phone.
2. Tap **Install app** at the top of the workout screen. If you don't see it, tap Chrome's **⋮** menu, then **Install and create shortcut** (or **Add to Home screen**), then **Install**.
3. Open it once from your home screen while you're online.
4. Test it: turn on airplane mode and open it again. It should still work.

## Good to know

- **Back up.** Uninstalling the app or clearing Chrome's site data can erase your workouts. The app reminds you every 2 weeks when you open it. Export, then copy the file from Downloads to Google Drive.
- **Barbells.** The weight is the total, bar included. Tap the button under the weight to add up the plates on one side instead.
- **Pounds or kilograms.** Settings > Weights switches everything. Each exercise can also have its own unit in its ••• menu. Weights are saved in pounds and shown in either one.
- **Train past midnight?** Settings > Your day sets when your day starts. Workouts before that time count as the day before.
- **Rest timer.** Keep the app on screen. Android web apps can't vibrate while the screen is off or another app is open. The app keeps the screen on for you during a workout.
- **No vibration?** Check Settings > Sounds and vibration on the phone. Battery saver can also let the screen turn off.

## Change something later

1. In your repository, click a file, then the pencil icon. `exercises.js` (the exercise list) is the easiest one to start with. Your split, saved workouts and saved splits are changed in the app, under Settings > My split.
2. Edit it and click **Commit changes**.
3. Wait a few minutes. Open the app online and tap **Reload** when it says a new version is ready.

| File | What it does |
|---|---|
| `plan.js` | The original plan, kept for older backups |
| `exercises.js` | The exercise list: 495 common ones, then rarer ones that only show up if you use them |
| `style.css` | Colors and sizes |
| `pixels.js` | Keeps every pixel the same size |
| `art/` | Buttons, windows and the font (see `CREDITS.md`) |
| `app.js` | How everything works |
| `index.html` | The empty page the app draws into |
| `sw.js` | Makes it work offline |
| `manifest.json` and icons | The home screen name and icon |
