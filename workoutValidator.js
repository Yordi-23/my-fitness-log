export function validateWorkout(workout) {

    if (!workout.exerciseName.trim()) {
        throw new Error("Please enter an exercise name.");
    }

    if (!workout.workoutType || !workout.date) {
        throw new Error("Please complete all required fields.");
    }

    if (!Number.isInteger(workout.duration) ||
        workout.duration <= 0) {
        throw new Error("Duration must be a positive whole number.");
    }

    if (!Number.isInteger(workout.sets) ||
        workout.sets < 0) {
        throw new Error("Sets cannot be negative or fractional.");
    }

    if (!Number.isInteger(workout.repetitions) ||
        workout.repetitions < 0) {
        throw new Error("Repetitions cannot be negative or fractional.");
    }

    if (!Number.isFinite(workout.weight) ||
        workout.weight < 0) {
        throw new Error("Weight must be a valid nonnegative number.");
    }

    return true;
}