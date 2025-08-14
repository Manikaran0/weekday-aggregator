// test.js
// Tests to verify solution.js works as intended

const assert = require('assert');
const { solution } = require('./solution');

// Test 1: All days present — just sum by weekday
const input1 = {
    '2020-01-01': 4,   // Wed
    '2020-01-02': 4,   // Thu
    '2020-01-03': 6,   // Fri
    '2020-01-04': 8,   // Sat
    '2020-01-05': 2,   // Sun
    '2020-01-06': -6,  // Mon
    '2020-01-07': 2,   // Tue
    '2020-01-08': -2   // Wed (extra Wed)
};
const expected1 = { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 };
assert.deepStrictEqual(solution(input1), expected1);

// Test 2: Missing days — should interpolate
const input2 = {
    '2020-01-01': 6,   // Wed
    '2020-01-04': 12,  // Sat
    '2020-01-05': 14,  // Sun
    '2020-01-06': 2,   // Mon
    '2020-01-07': 4    // Tue
};
const expected2 = { Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 };
assert.deepStrictEqual(solution(input2), expected2);

console.log("✅ All tests passed!");
