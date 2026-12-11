import { validateWorkout } from "./workoutValidator.js";

export class WorkoutManager {

    constructor(storage) {
        this.storage = storage;
    }

    getWorkouts() {
        return this.storage.load();
    }

    addWorkout(workout) {
        validateWorkout(workout);

        const workouts = this.getWorkouts();

        const newWorkout = {
            ...workout,
            id: crypto.randomUUID()
        };

        workouts.push(newWorkout);

        this.storage.save(workouts);

        return newWorkout;
    }

    updateWorkout(id, updatedWorkout) {

    validateWorkout(updatedWorkout);

    const workouts = this.getWorkouts();

    const index = workouts.findIndex(
        workout => workout.id === id
    );

    if (index === -1) {
        throw new Error("Workout not found.");
    }

    workouts[index] = {
        ...workouts[index],
        ...updatedWorkout,
        id: id
    };

    this.storage.save(workouts);

    return workouts[index];
}

deleteWorkout(id) {

    const workouts = this.getWorkouts();

    const index = workouts.findIndex(
        workout => workout.id === id
    );

    if (index === -1) {
        throw new Error("Workout not found.");
    }

    workouts.splice(index, 1);

    this.storage.save(workouts);
}
}