const workoutForm = document.getElementById("workoutForm");
const message = document.getElementById("message");
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

workoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const exerciseName = document.getElementById("exerciseName").value.trim();
    const workoutType = document.getElementById("workoutType").value;
    const date = document.getElementById("date").value;
    const duration = Number(document.getElementById("duration").value);
    const sets = Number(document.getElementById("sets").value);
    const repetitions = Number(document.getElementById("repetitions").value);
    const weight = Number(document.getElementById("weight").value);

    if (exerciseName === "") {
        message.textContent = "Please enter an exercise name.";
        return;
    }

    if (workoutType === "" || date === "") {
        message.textContent = "Please complete all required fields.";
        return;
    }

    if (duration <= 0 || sets < 0 || repetitions < 0 || weight < 0) {
        message.textContent = "Please enter valid numerical values.";
        return;
    }

    const workout = {
    id: Date.now(),
    exerciseName: exerciseName,
    workoutType: workoutType,
    date: date,
    duration: duration,
    sets: sets,
    repetitions: repetitions,
    weight: weight
};

workouts.push(workout);

localStorage.setItem("workouts", JSON.stringify(workouts));

message.textContent = "Workout saved successfully!";

workoutForm.reset();
displayWorkouts();
});

function displayWorkouts() {
    const workoutList = document.getElementById("workoutList");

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

        const type = document.createElement("p");
        type.textContent = "Type: " + workout.workoutType;

        const date = document.createElement("p");
        date.textContent = "Date: " + workout.date;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + workout.duration + " minutes";

        const sets = document.createElement("p");
        sets.textContent = "Sets: " + workout.sets;

        const reps = document.createElement("p");
        reps.textContent = "Repetitions: " + workout.repetitions;

        const weight = document.createElement("p");
        weight.textContent = "Weight: " + workout.weight + " lbs";

        workoutCard.appendChild(name);
        workoutCard.appendChild(type);
        workoutCard.appendChild(date);
        workoutCard.appendChild(duration);
        workoutCard.appendChild(sets);
        workoutCard.appendChild(reps);
        workoutCard.appendChild(weight);

        workoutList.appendChild(workoutCard);
    });
}

displayWorkouts();