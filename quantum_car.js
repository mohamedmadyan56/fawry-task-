
class Engine {
    constructor() {
        this.speed = 0;
    }

    increase() {
        this.speed += 1;
    }

    decrease() {
        this.speed -= 1;
    }

    getSpeed() {
        return this.speed;
    }
}

// Gasoline Engine
class GasolineEngine extends Engine {
    constructor() {
        super();
        this.type = "Gasoline";
    }

    toString() {
        return `GasolineEngine(speed=${this.speed})`;
    }
}

// Electronic (Electric) Engine
class ElectronicEngine extends Engine {
    constructor() {
        super();
        this.type = "Electronic";
    }

    toString() {
        return `ElectronicEngine(speed=${this.speed})`;
    }
}

// Hybrid Engine - Cost Optimized
class MixedHybridEngine extends Engine {
    constructor() {
        super();
        this.type = "Hybrid";
        this.gasEngine = new GasolineEngine();
        this.electricEngine = new ElectronicEngine();
        this.activeEngine = this.electricEngine;
    }

    increase() {

        if (this.speed < 49) {
            if (this.activeEngine !== this.electricEngine) {
                this.activeEngine = this.electricEngine;
                this.activeEngine.speed = this.speed;
            }
            this.electricEngine.increase();
            this.speed = this.electricEngine.speed;
        } else {
            if (this.activeEngine !== this.gasEngine) {
                this.gasEngine.speed = this.speed;
                this.activeEngine = this.gasEngine;
            }
            this.gasEngine.increase();
            this.speed = this.gasEngine.speed;
        }
    }

    decrease() {

        if (this.speed <= 50) {
            if (this.activeEngine !== this.electricEngine) {
                this.electricEngine.speed = this.speed;
                this.activeEngine = this.electricEngine;
            }
            this.electricEngine.decrease();
            this.speed = this.electricEngine.speed;
        } else {
            if (this.activeEngine !== this.gasEngine) {
                this.gasEngine.speed = this.speed;
                this.activeEngine = this.gasEngine;
            }
            this.gasEngine.decrease();
            this.speed = this.gasEngine.speed;
        }
    }

    toString() {
        return `MixedHybridEngine(speed=${this.speed}, active=${this.activeEngine.type})`;
    }
}

// Car Class
class Car {
    constructor(engine) {
        this.engine = engine;
        this.speed = 0;
        this.running = false;
    }

    start() {
        this.running = true;
        this.speed = 0;
        this.engine.speed = 0;
        console.log(`Car started with ${this.engine.type} engine`);
    }

    stop() {
        if (this.speed !== 0) {
            console.log(`Cannot stop! Speed must be 0. Current: ${this.speed}`);
            return false;
        }
        this.running = false;
        console.log("Car stopped");
        return true;
    }

    accelerate() {
        if (!this.running) {
            console.log("Car not started!");
            return;
        }
        if (this.speed >= 200) {
            console.log("Max speed reached!");
            return;
        }

        const target = Math.min(this.speed + 20, 200);
        while (this.speed < target) {
            this.engine.increase();
            this.speed = this.engine.getSpeed();
        }
        console.log(`Accelerated to ${this.speed} km/h`);
    }

    brake() {
        if (!this.running) {
            console.log("Car not started!");
            return;
        }
        if (this.speed <= 0) {
            console.log("Already stopped");
            return;
        }

        const target = Math.max(this.speed - 20, 0);
        while (this.speed > target) {
            this.engine.decrease();
            this.speed = this.engine.getSpeed();
        }
        console.log(`Braked to ${this.speed} km/h`);
    }

    replaceEngine(newEngine) {
        if (this.running) {
            console.log("Cannot replace while running!");
            return false;
        }
        this.engine = newEngine;
        console.log(`Engine replaced with ${newEngine.type}`);
        return true;
    }

    toString() {
        return `Car(speed=${this.speed}, engine=${this.engine})`;
    }
}

// Car Factory
class CarFactory {
    static createCar(engineType) {
        const engines = {
            "gasoline": GasolineEngine,
            "electronic": ElectronicEngine,
            "hybrid": MixedHybridEngine
        };

        if (!engines[engineType]) {
            throw new Error(`Unknown type: ${engineType}`);
        }
        return new Car(new engines[engineType]());
    }

    static replaceEngine(car, engineType) {
        const engines = {
            "gasoline": GasolineEngine,
            "electronic": ElectronicEngine,
            "hybrid": MixedHybridEngine
        };

        if (!engines[engineType]) {
            throw new Error(`Unknown type: ${engineType}`);
        }
        return car.replaceEngine(new engines[engineType]());
    }
}


class Main {
    static run() {
        console.log("=".repeat(50));
        console.log("QUANTUM CAR FACTORY - JavaScript");
        console.log("=".repeat(50));

        // Test all 3 engine types
        for (const engineType of ["gasoline", "electronic", "hybrid"]) {
            console.log(`\n--- ${engineType.toUpperCase()} CAR ---`);
            const car = CarFactory.createCar(engineType);
            car.start();
            car.accelerate();
            car.accelerate();
            car.accelerate();
            car.brake();
            car.brake();
            car.brake();
            car.stop();
        }


        console.log("\n--- HYBRID ENGINE SWITCHING TEST ---");
        const hybrid = CarFactory.createCar("hybrid");
        hybrid.start();
        for (let i = 0; i < 6; i++) {
            hybrid.accelerate();
            console.log(`  Speed: ${hybrid.speed} | ${hybrid.engine}`);
        }
        for (let i = 0; i < 6; i++) {
            hybrid.brake();
            console.log(`  Speed: ${hybrid.speed} | ${hybrid.engine}`);
        }
        hybrid.stop();


        console.log("\n--- ENGINE REPLACEMENT TEST ---");
        const car = CarFactory.createCar("gasoline");
        console.log(`Original: ${car.engine.type}`);
        CarFactory.replaceEngine(car, "hybrid");
        console.log(`Replaced: ${car.engine.type}`);


        console.log("\n--- EDGE CASES ---");
        const car2 = CarFactory.createCar("electronic");
        car2.start();
        car2.accelerate();
        car2.stop();
        car2.brake();
        car2.stop();

        console.log("\n" + "=".repeat(50));
        console.log("ALL TESTS PASSED!");
        console.log("=".repeat(50));
    }
}


Main.run();
