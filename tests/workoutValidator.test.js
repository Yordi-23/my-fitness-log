import test from "node:test";
import assert from "node:assert/strict";
import { validateWorkout } from "../workoutValidator.js";

const validWorkout = {
    exerciseName: "Bench Press",
    workoutType: "Strength Training",
    date: "2026-12-09",
    duration: 30,
    sets: 3,
    repetitions: 10,
    weight: 135
};

test("Accept a valid workout", () => {
    assert.equal(validateWorkout(validWorkout), true);
});

test("Reject an empty exercise name", () => {
    assert.throws(() => {
        validateWorkout({
            ...validWorkout,
            exerciseName: ""
        });
    });
});

test("Reject a whitespace-only exercise name", () => {
    assert.throws(() => {
        validateWorkout({
            ...validWorkout,
            exerciseName: "   "
        });
    });
});

test("Reject a negative duration", () => {
    assert.throws(() => {
        validateWorkout({
            ...validWorkout,
            duration: -10
        });
    });
});

test("Reject negative sets, repetitions and weight", () => {
    for (const field of ["sets", "repetitions", "weight"]) {
        assert.throws(() => {
            validateWorkout({
                ...validWorkout,
                [field]: -1
            });
        });
    }
});

test("Reject missing required information", () => {
    for (const field of ["workoutType", "date"]) {
        assert.throws(() => {
            validateWorkout({
                ...validWorkout,
                [field]: ""
            });
        });
    }
});