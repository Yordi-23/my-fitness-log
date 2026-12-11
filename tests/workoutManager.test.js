import test from "node:test";
import assert from "node:assert/strict";
import { WorkoutManager } from "../workoutManager.js";

function createManager() {

    let records = [];

    const storage = {
        load: () => structuredClone(records),

        save: (workouts) => {
            records = structuredClone(workouts);
        }
    };

    return new WorkoutManager(storage);
}

const validWorkout = {
    exerciseName: "Bench Press",
    workoutType: "Strength Training",
    date: "2026-12-10",
    duration: 30,
    sets: 3,
    repetitions: 10,
    weight: 135
};

test("Update an existing workout", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    manager.updateWorkout(workout.id, {
        ...validWorkout,
        weight: 155
    });

    assert.equal(manager.getWorkouts()[0].weight, 155);
});

test("Updating a workout does not create a duplicate", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    manager.updateWorkout(workout.id, {
        ...validWorkout,
        duration: 45
    });

    assert.equal(manager.getWorkouts().length, 1);

    assert.equal(manager.getWorkouts()[0].id, workout.id);
});

test("Reject an update with an empty exercise name", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    assert.throws(() => {

        manager.updateWorkout(workout.id, {
            ...validWorkout,
            exerciseName: ""
        });
    });

    assert.deepEqual(manager.getWorkouts(), [workout]);
});

test("Reject an update with invalid numerical values", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    for (const field of [
        "duration", "sets", "repetitions", "weight"
    ]) {
        assert.throws(() => {

            manager.updateWorkout(workout.id, {
                ...validWorkout,
                [field]: -10
            });
        });
    }

    assert.deepEqual(manager.getWorkouts(), [workout]);
});

test("Reject an update to a nonexistent workout", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    assert.throws(() => {

        manager.updateWorkout(
            "invalid-id",
            validWorkout
        );

    }, /Workout not found/);

    assert.deepEqual(manager.getWorkouts(), [workout]);
});

test("Preserve other workouts when editing", () => {

    const manager = createManager();

    const first = manager.addWorkout(validWorkout);

    const second = manager.addWorkout({
        ...validWorkout,
        exerciseName: "Squat"
    });

    manager.updateWorkout(first.id, {
        ...validWorkout,
        weight: 185
    });

    assert.deepEqual(manager.getWorkouts()[1], second);
});

test("Delete an existing workout", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    manager.deleteWorkout(workout.id);

    assert.equal(manager.getWorkouts().length, 0);
});

test("Reject deletion of a nonexistent workout", () => {

    const manager = createManager();

    const workout = manager.addWorkout(validWorkout);

    assert.throws(() => {

        manager.deleteWorkout("invalid-id");

    }, /Workout not found/);

    assert.deepEqual(manager.getWorkouts(), [workout]);
});

test("Deleting one workout preserves other workouts", () => {

    const manager = createManager();

    const first = manager.addWorkout(validWorkout);

    const second = manager.addWorkout({
        ...validWorkout,
        exerciseName: "Squat"
    });

    manager.deleteWorkout(first.id);

    assert.deepEqual(manager.getWorkouts(), [second]);
});

test("Delete all workout records", () => {

    const manager = createManager();

    const first = manager.addWorkout(validWorkout);

    const second = manager.addWorkout({
        ...validWorkout,
        exerciseName: "Treadmill"
    });

    manager.deleteWorkout(first.id);
    manager.deleteWorkout(second.id);

    assert.deepEqual(manager.getWorkouts(), []);
});

test("Deleted workouts remain removed after reloading", () => {

    let records = [];

    const storage = {
        load: () => structuredClone(records),

        save: (workouts) => {
            records = structuredClone(workouts);
        }
    };

    const manager = new WorkoutManager(storage);

    const workout = manager.addWorkout(validWorkout);

    manager.deleteWorkout(workout.id);

    const reopenedManager = new WorkoutManager(storage);

    assert.deepEqual(reopenedManager.getWorkouts(), []);
});

test("Edited workouts remain updated after reloading", () => {

    let records = [];

    const storage = {
        load: () => structuredClone(records),

        save: (workouts) => {
            records = structuredClone(workouts);
        }
    };

    const manager = new WorkoutManager(storage);

    const workout = manager.addWorkout(validWorkout);

    manager.updateWorkout(workout.id, {
        ...validWorkout,
        weight: 185
    });

    const reopenedManager = new WorkoutManager(storage);

    assert.equal(
        reopenedManager.getWorkouts()[0].weight,
        185
    );
});