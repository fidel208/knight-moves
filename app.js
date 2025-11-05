function getValidMoves([x, y]) {
    const moves = [
        [x + 2, y + 1],
        [x + 2, y - 1],
        [x - 2, y - 1],
        [x - 2, y + 1],
        [x + 1, y - 2],
        [x + 1, y + 2],
        [x - 1, y + 2],
        [x - 1, y - 2]
    ];

    return moves.filter(([a, b]) => a >= 0 && a <= 7 && b >= 0 && b <= 7);
}

function knightMoves(start, end) {
    if (start[0] === end[0] && start[1] === end[1]) {
        console.log(`You did 0 moves, Here is your path: \n [${start}]`);
        return [start];
    }

    const queue = [[start]];
    const visited = new Set();
    visited.add(start.toString());

    while (queue.length > 0) {
        const path = queue.shift();
        const current = path[path.length -1];

        for (const move of getValidMoves(current)) {
            const moveKey = move.toString();

            if (!visited.has(moveKey)) {
                visited.add(moveKey);
                const newPath = [...path, move];

                if (move[0] === end[0] && move[1] === end[1]) {
                    console.log(`You made it in ${newPath.length - 1} moves! Here is your path:`);

                    newPath.forEach((step) => console.log(`[${step}]`));
                    return newPath;
                }
                queue.push(newPath);
            }
        }
    }
}

knightMoves([3,3],[4,3]);