## Bugs and debugging

### Bug 1: CSS styling missing in external browser

**Date identified:** 1 December 2026

**Page affected:** index.html

**Expected result:**
The page should display a burgundy sidebar on the left, with
white navigation links and the dashboard content beside it.

**Actual result:**
The page displayed correctly in the VS Code preview. However,
when opened in Chrome, the page displayed default fonts,
underlined links and no burgundy sidebar.

![Dashboard without CSS styling](docs/testing/bug-01-before.png)

**Steps to reproduce:**
1. Open index.html in the VS Code preview.
2. Check that the sidebar styling appears.
3. Open index.html in Chrome.
4. Compare the appearance in both previews.

**Investigation:**
- Checked that the stylesheet link uses assets/css/style.css.
- Checked that this path matches the project folder structure.
- Compared the VS Code preview with the Chrome output.
- Identified that the Chrome output was not applying the CSS.

**Status:** Under investigation.

**Confirmed cause:** Not yet confirmed.

**Fix:** Not yet confirmed.

**Retest result:** Pending.

**Resolution/workaround:**
 
Installed the Live Server by Ritwick Dey. Opened the project through Live Server instead of opening
index.html directly using a file:/// address.

**Retest result:**
The burgundy sidebar, white navigation links and dashboard
layout displayed correctly in Chrome through Live Server.

![Dashboard styled through Live Server](docs/testing/bug-01-after.png)

**Status:**
Working through Live Server. The cause of the original
direct-file stylesheet loading failure remains unconfirmed.

### Bug 2: Incorrect Navigation Colour: 

**Date identified:** 1 December 2026

**Page affected:** index.html and CSS

**Expected result:**
The navigation should have the burgundy branding colour

**Actual result:**
A dark background colour on the navigation bar is presented and when the mouse hovers over the navigation the burgundy is presented. However I wanted the burgundy to be the main colour for the navigation.

![Dashboard styled through Live Server](docs/testing/bug-2-before.png)

**Steps to reproduce:**


**Investigation:**
- Check the .sidebar in the the CSS is set to the right colour
- Check the index.html Bootstrap <nav sidebar=""> element does not contain values that override the desired colour for the navigation. 



**Status:** Under investigation.

**Confirmed cause:** Not yet confirmed.

**Fix:** Not yet confirmed.

**Retest result:** Pending.

**Resolution/workaround:**
 
 - In the index.html Bootstrap <nav sidebar=""> the value bg-dark caused the dark background. this was removed and the #81213a was added. Then to add the darker burgundy colour when it hovers over the navigation, the fx colour #610018 was added to the .sidebar .nav-link:hover, .sidebar .nav-link:focus-visible {
    background-color: }

![Dashboard styled through Live Server](docs/testing/bug-2-after.png)

**Retest result:**
The dashboard presented the brand colours

**Status:**
Complete