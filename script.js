const workoutForm = document.getElementById("workoutForm");
const message = document.getElementById("message");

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

    message.textContent = "Workout information is valid.";
});