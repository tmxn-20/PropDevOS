# PropDevOS

## Project Overview 

PropDevOS is a property development management tool that is designed to help property developers to centralise their project information on a single platform.

This PropDevOS is a prototype V.1 that will be the foundation to creating a second brain for property developers. In this V.1 we are focusing on developing a responsive, static front-end
prototype using HTML, CSS and Bootstrap.

## Project Goals

- Create a responsive dashboard using HTML and CSS.
- Implement Bootstrap for responsive layouts.
- Provide clear navigation between pages.
- Use semantic HTML for accessibility.
- Present project information in an organised way.

## User Experience (UX)

### Target Audience 

This prototype are for individuals in the property industry specifically:

- Property Developers managing multiple projects 
- Property Project Managers overseeing refurbishment works
- Property Investors monitoring investments 

### User problem 

Property professional that are responsible for managing multiple property developments experience an overwhelming load of information about each of their projects. It becomes difficult tracking which projects are on its current stages, tracking the financials such as refurbishment costs, refurbishment variations. This can lead to project delays and mistakes that can cost an individuals reputation in this industry. 


### User Stories 

Being a property developer, I want to:

- View all my active projects in one dashboard.
- Navigate easily between different projects.
- View project progress and development stages.
- See key financial information such as budgets
  and estimated GDV.
- Access the dashboard on mobile and desktop.



## Design- wireframes, colours and typography

### Colour Scheme 

The following colours are used for the design system 
 
 Primary: #610018
 Accent: #E8D7C5
 Background: #F6F5F3
 Cards: #FFFFFF
 Texts: #252525
 Progress Bar: #25704A 

### Typography 

Text-font for the project uses a sans-serif font for readability and a cleaner consistent presentation.

### Responsive Design 

Bootstrap's grid system is used to support the responsive layout across different screen sizes 

### Wireframes 




## Design Decision

### Navigation Placement 

- I placed the navigation bar on the left hand side of the dashboard to allow users to have constant access to their Dashboard, Projects and Project Details page. 

This layout allows the navigation to be separate to the main content of the page making it easier for users to move from one page to another.

- I decided to place 4 separate cards using a <div> tag for the summary cards and <section> tag for the current project card.
Using the <div> tag for the summary cards allows the section to be aranged into the 3 sections side by side, whilst the <section> tag allows me to introduce a new topic. This makes the structure clearer for the users to navigate around the dashboard.


### To Do List Cards

#### Version 1 - Initial Design

The inital design below which just consists of HTML and CSS gave an editable checklist,
each field contained - Property address
- Task description
- Due date
- Completion checkbox
- Strike-through functionality
- Vertical scrolling

![Original T0-DO LIST](docs/design-decisions//todo-version-1.png)

When reviewing the layout of the to do list, I identified limitation that negatively impact
the user experience:
- The individual task entry occupied too much space on the dashboard 
- The user was restricted to a limited number of entries
- Tasks were not able to be saved so when users open the dashboard again the tasks disappeared
- The layout  just looked clustered and unprofesional

Overall this layout does not present a clear display. The user of this dashboard requires quick identification of 
the tasks that are uregently required to take actions, therefore this display is not appropriate for the intended user.

#### Version 2 - Revised Design

The revised design shows a collapsable new form which allows users to create individual task when required.
The form is hidden until the user selects the '+ new task' button displaying the form which reduces the visual clutter
in the intial design.

The revised to do section has: 

- A collapsible task creation form.
- Dynamic task creation.
- A compact task display.
- Individual completion checkboxes.
- Strike-through functionality for completed tasks.
- Automatic clearing of the form after submission.
- Automatic closing of the form after submission.
- Vertical scrolling to accommodate multiple tasks.

![Revised T0-DO LIST](docs/design-decisions//todo-version-2.png)

#### Implementation of Javascript and AI assistance

When redesigning the to do section of the dashboard, HTML and CSS could not provide 
the dynamic task creation and functionality required. So, I included Javascript to this current project. 
Despite Javascript is beyond the current level of study and primary learning objectives of this project, 
I wanted to create a dashboard that provided function and realistic user experience. 

Therefore, I used Chatgpt to generate the JavaScript
code required to retrieve user input, dynamically
create task entries and display them within the
To Do List. 

## Technologies Used

### Bootstrap

I used bootstrap 5.3.9 to create a responsive dashboard layout.
The dashboards uses Bootstraps 12-column grid. On screens 768px wide and above, the navigation occupies three columns and the main content occupies nine. On smaller screens,
the navigation stacks above the content.

This project still has a custom CSS which has the #610018 brading colour, navigation hover aqnd keyboard-focus style.



## Testing — link to TESTING.md


## Deployment

## Future Development — your detailed product roadmap

### To Do List Enhancement

Currently, the to do list presents limitations which can be addressed into the future development of this dashboard.

Limitations:
- Tasks are temporarily displayed on the dashboard but disappears when it is refreshed.
- Incomplete tasks which are overdue are not highlighted
- Being able to delete and edit existing tasks
- Having a sorting filter by due dates/priority task

In the future whilst developing this project, I would implement a way to enable the users to 
identify which tasks require prioritising by adding a sorting feature and automatic deadline idenitifcation. 



## Credits and Acknowledgements

- [Bootstrap](https://getbootstrap.com/) provides the responsive
  grid and utility classes used throughout the dashboard.

- [HTML Geeksforgeeks](https://www.geeksforgeeks.org/html/html-tutorial/) enables further 
 understanding of the HMTL structure.

 - [W3 Schools](https://www.w3schools.com/htmlcss/) enables further 
 understanding of the CSS styling.

 - [Artificial Intelligence – ChatGPT -  Model GPT-6.3 Astra Medium](https://chatgpt.com/)
used to support the creation of the Javascript code for the to do list [script.js](assets/js/script.js)

- [Javascript] 
