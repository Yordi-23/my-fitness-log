import { WorkoutStorage } from "./workoutStorage.js";
import { WorkoutManager } from "./workoutManager.js";

const storage = new WorkoutStorage(localStorage);
const manager = new WorkoutManager(storage);

const workoutForm = document.getElementById("workoutForm");
const message = document.getElementById("message");

function getFormData() {
    return {
        exerciseName:
            document.getElementById("exerciseName").value.trim(),

        workoutType:
            document.getElementById("workoutType").value,

        date:
            document.getElementById("date").value,

        duration:
            Number(document.getElementById("duration").value),

        sets:
            Number(document.getElementById("sets").value),

        repetitions:
            Number(document.getElementById("repetitions").value),

        weight:
            Number(document.getElementById("weight").value)
    };
}

workoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        const workout = getFormData();

        manager.addWorkout(workout);

        message.textContent = "Workout saved successfully!";

        workoutForm.reset();

        displayWorkouts();

    } catch (error) {
        message.textContent = error.message;
    }
});

function displayWorkouts() {

    const workoutList =
        document.getElementById("workoutList");

    const workouts = manager.getWorkouts();

    workoutList.innerHTML = "";

    if (workouts.length === 0) {
        workoutList.textContent = "No workouts recorded yet.";
        return;
    }

    workouts.forEach(function(workout) {

        const workoutCard = document.createElement("div");
        workoutCard.className = "workout-card";

        const name = document.createElement("h3");
        name.textContent = workout.exerciseName;

        workoutCard.appendChild(name);

        const details = [
            "Type: " + workout.workoutType,
            "Date: " + workout.date,
            "Duration: " + workout.duration + " minutes",
            "Sets: " + workout.sets,
            "Repetitions: " + workout.repetitions,
            "Weight: " + workout.weight + " lbs"
        ];

        details.forEach(function(detail) {
            const paragraph = document.createElement("p");

            paragraph.textContent = detail;

            workoutCard.appendChild(paragraph);
        });

        workoutList.appendChild(workoutCard);
    });
}

displayWorkouts();