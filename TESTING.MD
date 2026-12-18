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


**Confirmed cause:** Not yet confirmed.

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
A dark background colour on the navigation bar is presented and when the mouse 
hovers over the navigation the burgundy is presented. However I wanted the burgundy
 to be the main colour for the navigation.

![Dashboard styled through Live Server](docs/testing/bug-2-before.png)

**Steps to reproduce:**


**Investigation:**
- Check the .sidebar in the the CSS is set to the right colour
- Check the index.html Bootstrap <nav sidebar=""> element does not contain 
values that override the desired colour for the navigation. 

**Resolution/workaround:**
 
 - In the index.html Bootstrap <nav sidebar=""> the value bg-dark caused the dark background. 
 This was removed and the #81213a was added. Then to add the darker burgundy colour when
  it hovers over the navigation, the fx colour #610018 was added to the .sidebar .nav-link:hover, 
  .sidebar .nav-link:focus-visible {
    background-color: }

![Dashboard styled through Live Server](docs/testing/bug-2-after.png)

**Retest result:**
The dashboard presented the brand colours

**Status:**
Complete


### Bug 3: CSS Styling affecting the text of the summary cards

 **Date identified:** 8 December 2026

**Page affected:** index.html and CSS file

**Expected result:**

The dashboard should contain styled figures on the summmary cards. 
The figure should appear with a bold burgundy text. 


**Actual result:**

When viewing the dashboard, the figures within the summary card should contain a 
bold burgundy font similar to the figure shown on the total estimated GDV.
However, it shows unstyled font size and colour.

![Summmary card showing incorrect font colour and size](docs/testing/bug-3-before.png)

**Steps to reproduce:**
1. Open index.html in the VS Code preview.
2. Check that the sidebar styling appears.
3. Open index.html in Chrome.
4. Compare the appearance in both previews.

**Investigation:**
- Check the HTML and CSS files contain the same value pair.


**Status:** Complete

**Confirmed cause:**

- In the  <p class="summary-value"> </p> section of the total projects and At-risk 
projects, the word value does no contains an 's'. But on the CSS file .summary-values {
}, it does contain an 's' which only styled the £200,000 because it was written 
<p class="summary-values">£200,000</p> containing an 's' in value.


**Resolution/workaround:**
 
For the easibility to write the code, i have decided the 's' from the word value on 
both the HMTL and CSS file


**Retest result:**

![Summmary card showing correct styling](docs/testing/bug-3-after.png)

**Status:**

Complete 8/12/26

### Bug 4 : Button Appearance and form positioning 

**Date identified:** 17 December 2026

**Page affected:** CSS spage

**Expected result:**
When the new task button is pressed the button should remain compact in the right top corner.
When a new task is needed, the form should input field should be underneath the to do heading.

**Actual result:**
When the new form button is pressed, the button is stretched across the form and the input field 
appears undearneath the new task button and too far to the right of the page. ??

![New task button and form card](docs/testing/bug-4-before.png)

**Cause**
The New Task button and form share the same parent container, so when the form opens, 
the container can grow and cause the button to stretch with it. 
Because the parent container is positioned on the right, the form also appears on the right.

**Solution:**
Removed Flexbox from the tasks-header and applied
width: fit-content and margin-left: auto to the
summary element. Used a vertical Flexbox layout
for the form fields.

**Retest Result**
![New task button and form card](docs/testing/bug-4-after.png)

**Status:**

Complete 17/12/26


