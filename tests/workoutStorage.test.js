import test from "node:test";
import assert from "node:assert/strict";
import { WorkoutStorage } from "../workoutStorage.js";
import { WorkoutManager } from "../workoutManager.js";

class MemoryStorage {

    constructor() {
        this.data = new Map();
    }

    getItem(key) {
        return this.data.get(key) ?? null;
    }

    setItem(key, value) {
        this.data.set(key, value);
    }
}

test("Return an empty list when no workouts exist", () => {

    const storage = new WorkoutStorage(new MemoryStorage());

    assert.deepEqual(storage.load(), []);
});

test("Save and retrieve workout records", () => {

    const storage = new WorkoutStorage(new MemoryStorage());

    const workouts = [
        { id: 1, exerciseName: "Bench Press" }
    ];

    storage.save(workouts);

    assert.deepEqual(storage.load(), workouts);
});

test("Retain records when the storage component is recreated", () => {

    const memory = new MemoryStorage();

    const storage = new WorkoutStorage(memory);

    const workouts = [
        { id: 1, exerciseName: "Squat" }
    ];

    storage.save(workouts);

    const reopenedStorage = new WorkoutStorage(memory);

    assert.deepEqual(reopenedStorage.load(), workouts);
});

test("Workout manager accepts an alternative storage implementation", () => {

    let records = [];

    const fakeStorage = {
        load: () => structuredClone(records),
        save: (workouts) => {
            records = structuredClone(workouts);
        }
    };

    const manager = new WorkoutManager(fakeStorage);

    manager.addWorkout({
        exerciseName: "Bench Press",
        workoutType: "Strength Training",
        date: "2026-12-09",
        duration: 30,
        sets: 3,
        repetitions: 10,
        weight: 135
    });

    assert.equal(manager.getWorkouts().length, 1);

    assert.equal(
        manager.getWorkouts()[0].exerciseName,
        "Bench Press"
    );
});