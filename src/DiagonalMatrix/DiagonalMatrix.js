import { fileURLToPath } from 'node:url';

// // Problem statement goes here.
// Given an N × N matrix, rotate all elements clockwise by 90 degrees except those on the main and secondary diagonals. 
// Elements on either diagonal must remain in their original positions.

// Input 
// matrix = [
//     [1,  2,  3,  4],
//     [5,  6,  7,  8],
//     [9,  10, 11, 12],
//     [13, 14, 15, 16]
// ];

// Output
// [
//     [1,  9,  5,  4],
//     [14, 6,  7,  2],
//     [15, 10, 11, 3],
//     [13, 12, 8,  16]
// ]

// Constraints:
// - N is between 1 and 500.
// - Expected time complexity: O(n²).
// - Returning a new matrix is permitted.


export function solution(matrix) {
    const copy = matrix.map(row => [...row]);
    const length = matrix.length;
    for (let i = 0; i < length; i++) {
        for (let j = 0; j < length; j++) {
            if (i === j || (i + j) === length - 1) {
                copy[i][j] = matrix[i][j];
            }
            else {
                copy[j][length - i - 1] = matrix[i][j];
            }
        }
    }
    return copy;
}

// Runs only when this file is executed directly, not when the tests import it.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    console.log(solution([
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
        [13, 14, 15, 16]
    ]));
}
