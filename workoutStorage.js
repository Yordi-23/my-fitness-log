export class WorkoutStorage {

    constructor(storage) {
        this.storage = storage;
        this.key = "workouts";
    }

    load() {
        const data = this.storage.getItem(this.key);

        return data ? JSON.parse(data) : [];
    }

    save(workouts) {
        this.storage.setItem(
            this.key,
            JSON.stringify(workouts)
        );
    }
}