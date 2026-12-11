import { WorkoutStorage } from "./workoutStorage.js";
import { WorkoutManager } from "./workoutManager.js";

const storage = new WorkoutStorage(localStorage);
const manager = new WorkoutManager(storage);

const workoutForm = document.getElementById("workoutForm");
const message = document.getElementById("message");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

let editingId = null;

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

        if (editingId === null) {

            manager.addWorkout(workout);

            message.textContent =
                "Workout saved successfully!";

        } else {

            manager.updateWorkout(editingId, workout);

            message.textContent =
                "Workout updated successfully!";
        }

        resetForm();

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

        const  editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", function() {

            editWorkout(workout);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            deleteWorkout(workout);
    });

        workoutCard.appendChild(editButton);
        workoutCard.appendChild(deleteButton);

        workoutList.appendChild(workoutCard);
});
}

function editWorkout(workout) {

    editingId = workout.id;

    document.getElementById("exerciseName").value =
        workout.exerciseName;

    document.getElementById("workoutType").value =
        workout.workoutType;

    document.getElementById("date").value =
        workout.date;

    document.getElementById("duration").value =
        workout.duration;

    document.getElementById("sets").value =
        workout.sets;

    document.getElementById("repetitions").value =
        workout.repetitions;

    document.getElementById("weight").value =
        workout.weight;

    formTitle.textContent = "Edit Workout";
    submitButton.textContent = "Save Changes";
    cancelButton.hidden = false;

    message.textContent = "";

    workoutForm.scrollIntoView({
        behavior: "smooth"
    });
}

function resetForm() {

    editingId = null;

    workoutForm.reset();

    formTitle.textContent = "Add Workout";
    submitButton.textContent = "Add Workout";
    cancelButton.hidden = true;
}

function deleteWorkout(workout) {

    const confirmed = window.confirm(
        "Are you sure you want to delete " +
        workout.exerciseName + "?"
    );

    if (!confirmed) {
        return;
    }

    try {

        manager.deleteWorkout(workout.id);

        if (editingId === workout.id) {
            resetForm();
        }

        message.textContent =
            "Workout deleted successfully!";

        displayWorkouts();

    } catch (error) {

        message.textContent = error.message;
    }
}
cancelButton.addEventListener("click", function() {

    resetForm();

    message.textContent = "Editing canceled.";
});
displayWorkouts();