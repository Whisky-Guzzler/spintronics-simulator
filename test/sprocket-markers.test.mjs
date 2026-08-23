import assert from 'node:assert/strict';
import { getDistinctAvailableSprocketLevels } from '../public/sprocket-availability.mjs';

function availableLevels(part, usedLevels = [])
{
    return getDistinctAvailableSprocketLevels(part, (level) => !usedLevels.includes(level));
}

const junction = {
    sprocketExists: [true, true, true],
    sprocketRadius: [88, 58.5, 29.5]
};
const transistor = {
    sprocketExists: [true, false, true],
    sprocketRadius: [58.5, 0, 90.5]
};
const sameRadiusLevels = {
    sprocketExists: [true, true, true],
    sprocketRadius: [58.5, 58.5, 90.5]
};

assert.deepEqual(availableLevels(junction), [0, 1, 2]);
assert.equal(availableLevels(junction).length * 2, 6, 'Junction renders six markers');

assert.deepEqual(availableLevels(transistor), [0, 2]);
assert.equal(availableLevels(transistor).length * 2, 4, 'Transistor renders four markers');

assert.deepEqual(availableLevels(sameRadiusLevels), [0, 2]);
assert.equal(availableLevels(sameRadiusLevels).length * 2, 4,
    'Equal-radius levels collapse to one visible marker pair');
assert.deepEqual(availableLevels(sameRadiusLevels, [0]), [1, 2],
    'An unused equal-radius level keeps its shared marker pair visible');
assert.deepEqual(availableLevels(sameRadiusLevels, [0, 1]), [2],
    'A marker pair disappears when every level at that radius is used');

console.log('Sprocket marker regression tests passed.');
