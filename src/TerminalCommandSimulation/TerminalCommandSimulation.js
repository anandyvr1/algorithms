import { fileURLToPath } from 'node:url';

// You are given an array of terminal commands.

// The supported commands are:
// - "cp"
// - "ls"
// - "mv"
// - "!k" — repeat the command originally entered at position k, using one-based indexing.
// A repeated command may reference another repeated command. Count how many times each of the three actual commands executes.

// Return the result in the order [cp, ls, mv].


// commands = [
//     "ls",
//     "cp",
//     "mv",
//     "!1",
//     "!2",
//     "!4"
// ];

// solution(commands);
// // [2, 3, 1]


// commands = [
//     "cp",
//     "!1",
//     "!2",
//     "!3",
//     "mv",
//     "!5"
// ];

// solution(commands);
// // [4, 0, 2]

// Constraints:
// - Up to 100,000 commands.
// - Every reference points to an earlier command.
// - Aim for O(n) time complexity.


const OUTPUT_INDEX = { cp: 0, ls: 1, mv: 2 };

function runCommand(command, i, output, modifiedCommand) {
    output[OUTPUT_INDEX[command]] += 1;
    modifiedCommand[i] = command;
}

export function solution(commands) {
    const modifiedCommand = [...commands];
    const output = [0, 0, 0];
    for (let i = 0; i < commands.length; i++) {
        switch (commands[i]) {
            case 'cp':
            case 'ls':
            case 'mv':
                runCommand(commands[i], i, output, modifiedCommand);
                break;
            default:
                const commandIndex = commands[i].slice(1) - 1;
                const newCommand = modifiedCommand[commandIndex];
                runCommand(newCommand, i, output, modifiedCommand);

        }
    }
    return output;
}

// Runs only when this file is executed directly, not when the tests import it.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    console.log(solution(['ls', 'cp', 'mv', '!1', '!2', '!4'])); // expected [2, 3, 1]
    console.log(solution(['cp', '!1', '!2', '!3', 'mv', '!5'])); // expected [4, 0, 2]
}
