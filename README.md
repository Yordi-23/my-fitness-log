# My Fitness Log

## Author

Yordi Juarez

CS 319 — Semester Project

## Project Description

My Fitness Log is a web application that allows users to record, review, edit, and delete workout records. The purpose of this application is to provide users with a simple and organized way to maintain a personal fitness log.

## Sprint 1 Goal

Allow users to record new workouts, save their workout information, and view their recorded workouts in a fitness log.

## Sprint 2 Goal

Allow users to edit and delete previously recorded workouts so that they can correct mistakes, update workout information, and maintain an accurate fitness log.

## Sprint 1 Features

- Add new workout records.
- Enter exercise name, workout type, date, duration, sets, repetitions, and weight.
- Validate required fields and numerical values.
- Display recorded workouts.
- Store workout records using browser localStorage.
- Retrieve saved workouts after refreshing the application.

## Sprint 2 Features

- Edit existing workout records.
- Automatically populate the form with existing workout information.
- Save updated workout information.
- Cancel editing without modifying the original record.
- Delete existing workout records.
- Display a confirmation message before deleting a workout.
- Retain changes after refreshing or reopening the application.
- Apply the Single Responsibility Principle and Dependency Inversion Principle.
- Generate unique workout IDs using UUIDs.
- Run automated tests for workout validation, storage, editing, and deletion.

## Technologies Used

- HTML5 — Application structure.
- CSS3 — Application styling and layout.
- JavaScript — Application logic and input validation.
- JavaScript Modules — Separation of application components.
- localStorage — Browser-based data storage.
- Node.js — Automated testing environment.
- Node.js Test Runner (node:test) — Automated testing framework.
- Python — Local web server.
- Git — Version control.
- GitHub — Source code hosting, feature branches, and pull requests.

## Prerequisites

- A modern web browser, such as Google Chrome, Microsoft Edge, or Firefox.
- Git 2.x or newer for cloning the repository.
- Python 3.x for running the local web server.
- Node.js version 22 or newer for automated testing.
- npm, which is included with Node.js.
- Visual Studio Code is optional for editing the source code.

## Installation

1. Clone the project repository:

       git clone https://github.com/Yordi-23/my-fitness-log.git

2. Navigate to the project folder:

       cd my-fitness-log

3. No external packages or dependencies need to be installed. The application uses standard JavaScript and the built-in Node.js testing framework.

Alternatively, download the repository as a ZIP file from GitHub and extract its contents.

## Configuration

No additional configuration is required. The application does not require a database server, API keys, environment variables, or user accounts.

Workout records are stored locally in the user's web browser using localStorage.

## Running the Application

Open a terminal inside the my-fitness-log project folder.

Start a local web server:

    python -m http.server 8000

If the python command is unavailable, try:

    python3 -m http.server 8000

On Windows, the following command may also be used:

    py -m http.server 8000

Open a web browser and navigate to:

http://localhost:8000

The My Fitness Log application should appear with an Add Workout form and a Workout List.

The application must be run through a local web server because it uses JavaScript modules.

To stop the server, press Ctrl+C in the terminal.

## Trying the Sprint 1 Functionality

1. Open the application.
2. Locate the Add Workout form.
3. Enter the following fictional sample workout:

   - Exercise Name: Bench Press
   - Workout Type: Strength Training
   - Date: 12/10/2026
   - Duration: 30 minutes
   - Sets: 3
   - Repetitions: 10
   - Weight: 135 lbs

4. Click Add Workout.
5. Verify that the workout appears in the Workout List.
6. Refresh the page and verify that the workout remains available.
7. Attempt to submit a workout with an empty exercise name or negative numerical values.
8. Verify that invalid submissions are rejected.

No sample data needs to be imported.

## Trying the Sprint 2 Functionality

### Edit a Workout

1. Add a workout using the Add Workout form.
2. Locate the saved workout in the Workout List.
3. Click the Edit button.
4. Verify that the workout's existing information appears in the form.
5. Change the weight from 135 lbs to 155 lbs.
6. Click Save Changes.
7. Verify that the workout is updated without creating a duplicate.
8. Refresh the page and verify that the updated information remains saved.

### Cancel Editing

1. Select Edit on an existing workout.
2. Modify one or more fields.
3. Click Cancel Editing.
4. Verify that the original workout information remains unchanged.

### Delete a Workout

1. Add two or more workout records.
2. Click Delete on one of the workouts.
3. Select Cancel in the confirmation message.
4. Verify that the workout remains in the list.
5. Click Delete again.
6. Confirm the deletion.
7. Verify that only the selected workout is removed.
8. Refresh the page and verify that the deleted workout does not reappear.
9. Delete all remaining sample workouts and verify that the empty workout list message appears.

## Automated Testing

The application uses the Node.js built-in testing framework, node:test, and the node:assert/strict assertion module.

Node.js version 22 or newer is required. No external npm packages are required.

Open a terminal inside the root my-fitness-log project folder and run:

    npm test

If Windows PowerShell prevents npm scripts from running, use:

    npm.cmd test

The automated tests cover:

- Valid workout information.
- Empty and whitespace-only exercise names.
- Missing required information.
- Invalid numerical values.
- Saving and retrieving workout records.
- Alternative storage implementations.
- Updating existing workouts.
- Preventing duplicate records when editing.
- Updating nonexistent workout IDs.
- Deleting existing workouts.
- Deleting nonexistent workout IDs.
- Preserving other workout records.
- Persistence of edited and deleted workout records.

The automated tests use in-memory storage instead of modifying actual browser localStorage data.

## SOLID Principles

### Single Responsibility Principle (SRP)

During Sprint 1, script.js handled input validation, storage, workout management, and user interface operations.

During Sprint 2, these responsibilities were separated into dedicated JavaScript modules. workoutValidator.js handles validation, workoutStorage.js handles storage, workoutManager.js manages workout operations, and script.js handles user interface interactions.

This makes the application easier to maintain, modify, and test.

### Dependency Inversion Principle (DIP)

During Sprint 1, workout management logic directly accessed browser localStorage.

During Sprint 2, WorkoutManager receives a storage dependency through its constructor and uses the load() and save() methods instead of directly accessing localStorage.

This allows the application to use browser storage during normal operation and alternative in-memory storage during automated testing without modifying the workout management logic.

## Project File Structure

- index.html — Application structure and workout form.
- style.css — Application styling and layout.
- script.js — User interface and event handling.
- workoutValidator.js — Workout input validation.
- workoutStorage.js — Saving and retrieving workout records.
- workoutManager.js — Adding, editing, and deleting workout records.
- package.json — Project configuration and automated testing command.
- tests/workoutValidator.test.js — Automated validation tests.
- tests/workoutStorage.test.js — Automated storage tests.
- tests/workoutManager.test.js — Automated editing, deletion, and persistence tests.
- README.md — Project documentation.
- .gitignore — Files excluded from Git version control.

## Version Control

Sprint 1 development was completed using incremental Git commits.

Sprint 2 development uses feature branches and GitHub pull requests to merge new functionality into the main branch.

Sprint 2 feature branches include:

- feature/workout-storage
- feature/edit-workout
- feature/delete-workout

## Known Limitations

- Workout records are stored locally in the user's browser.
- Workout records are not synchronized across browsers or devices.
- Clearing browser localStorage will remove saved workout records.
- Automated storage tests use in-memory storage. Browser persistence and confirmation dialogs are checked manually.
- The application must be run through a local web server.
- Filtering and sorting workouts are not implemented yet.
- Workout statistics and the dashboard are not implemented yet.
- The application does not support user accounts.

## Future Development

Future sprints will focus on filtering and sorting workout records, calculating workout statistics, creating a dashboard, and improving the application's design and user experience.