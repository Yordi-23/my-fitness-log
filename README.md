# My Fitness Log

## Author

Yordi Juarez

CS 319 — Semester Project

## Project Description

My Fitness Log is a web application that allows users to record and keep track of their workouts. Users can enter information about their exercise activities and review previously recorded workouts.

The purpose of this application is to provide users with a simple and organized way to maintain a personal fitness log.

## Sprint 1 Goal

Allow users to record new workouts, save their workout information, and view their recorded workouts in a fitness log.

## Sprint 1 Features

- Add new workout records.
- Enter exercise name, workout type, date, duration, sets, repetitions, and weight.
- Validate required fields and numerical values.
- Display recorded workouts.
- Store workout records using browser localStorage.
- Retrieve saved workouts after refreshing the application.

## Technologies Used

- HTML5 — Application structure.
- CSS3 — Application styling and layout.
- JavaScript — Application logic and input validation.
- localStorage — Browser-based data storage.
- Git — Version control.
- GitHub — Source code hosting.

## Prerequisites

- A modern web browser, such as Google Chrome, Microsoft Edge, or Firefox.
- Git 2.x or later if cloning the repository.
- Python 3.x if running the application through a local web server.
- Visual Studio Code is optional for viewing or editing the source code.

## Installation

1. Clone the project repository using the following command:

       git clone https://github.com/YOUR-USERNAME/my-fitness-log.git

2. Navigate to the project folder:

       cd my-fitness-log

3. No additional packages or dependencies need to be installed.

Alternatively, download the repository as a ZIP file from GitHub and extract its contents.

## Configuration

No additional configuration is required. The application does not require a database server, API keys, environment variables, or user accounts.

Workout records are stored locally in the user's web browser using localStorage.

## Running the Application

Open a terminal inside the my-fitness-log project folder.

Start a local web server using Python:

    python -m http.server 8000

If the python command is unavailable, try python3 or py instead.

Open a web browser and navigate to:

http://localhost:8000

The My Fitness Log application should appear with an Add Workout form and a Workout List.

To stop the server, press Ctrl+C in the terminal.

## Trying the Sprint 1 Functionality

1. Open the application.
2. Locate the Add Workout form.
3. Enter the following fictional sample workout:

   - Exercise Name: Bench Press
   - Workout Type: Strength Training
   - Date: 12/04/2026
   - Duration: 30 minutes
   - Sets: 3
   - Repetitions: 10
   - Weight: 135 lbs

4. Click Add Workout.
5. Verify that the workout appears in the Workout List.
6. Add another workout and verify that both records appear.
7. Refresh the page and verify that the saved workouts remain available.
8. Attempt to submit a workout with an empty exercise name.
9. Attempt to submit a workout with negative numerical values.
10. Verify that invalid submissions are rejected.

No sample data needs to be installed or imported.

## Project File Structure

- index.html — Application structure and workout form.
- style.css — Application design and styling.
- script.js — Input validation, workout storage, and display functionality.
- README.md — Project documentation and instructions.
- .gitignore — Files excluded from Git version control.

## Known Limitations

- Workout records are stored in the local browser and are not synchronized across devices.
- Clearing browser localStorage will remove saved workout records.
- Workout IDs are generated using timestamps, which may produce duplicate IDs in rare circumstances.
- Editing and deleting workouts are not implemented in Sprint 1.
- Filtering and sorting workouts are not implemented in Sprint 1.
- Workout statistics and the dashboard will be implemented in later sprints.
- The application does not support user accounts.

## Future Development

Future sprints will focus on editing and deleting workout records, filtering workouts, calculating workout statistics, and improving the application design and user experience.