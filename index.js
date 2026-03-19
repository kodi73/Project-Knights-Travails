let directions = [[2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];

class Queue {
    constructor() {
        this.items = [];
    }
    
    enqueue(element) {
        this.items.push(element);
    }

    dequeue(element) {
        return this.items.shift();
    }
    
    peek() {
    return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

function isValidPosition(x, y) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

function getValidMoves(step) {
    let result = [];

    for (let dir of directions) {
        let nr = dir[0] + step[0];
        let nc = dir[1] + step[1];

        if (isValidPosition(nr, nc))
            result.push([nr, nc]);
    }

    return result;
}

function knightMoves(start, end) {
    let q = new Queue();
    let set = new Set();
    q.enqueue([start]);
    set.add(start.toString());

    while (q.size() !== 0) {
        const currentPath = q.dequeue();
        const currentStep = currentPath[currentPath.length - 1];
        if (currentStep.toString() === end.toString()) {
            printPath(currentPath);
            return currentPath;
        }
        
        const possibleSteps = getValidMoves(currentStep);

        for (let step of possibleSteps) {
            if (!set.has(step.toString())) {
                set.add(step.toString());
                q.enqueue([...currentPath, step]);
            }
        }
    }

    return null;
}

function printPath(path) {
    console.log("Yay! You made it in " + (path.length - 1) + " steps. Here's the path:");

    for (let step of path) {
        console.log(step);
    }
}

knightMoves([0,0], [1,2]);
knightMoves([0,0], [3,3]);
knightMoves([0,0], [7,7]);
knightMoves([3,3], [0,0]);
