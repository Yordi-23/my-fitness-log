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
}