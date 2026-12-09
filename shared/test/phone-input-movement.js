// TwinDesk — Copyright (C) 2026 inukaasith. GPL-3.0, see LICENSE.
'use strict';

const assert = require('node:assert/strict');
const { PhoneInput } = require('../phoneinput.js');

async function tick(ms = 40) {
    await new Promise((resolve) => setTimeout(resolve, ms));
}

(async () => {
    const sent = [];
    const input = new PhoneInput((message) => sent.push(message));

    const originalNow = Date.now;
    let now = 1000;
    Date.now = () => now;

    input.mouse(2, 10, 20, 1080, 2400, 0, 0);
    now += 10;
    input.mouse(2, 30, 40, 1080, 2400, 0, 0);
    now += 25;
    input.mouse(2, 50, 60, 1080, 2400, 0, 0);
    await tick(5);

    assert.deepStrictEqual(sent, [{ t: 'phone.in', a: 'm', x: 10, y: 20 }]);

    input.mouse(0, 50, 60, 1080, 2400, 1, 1);
    input.mouse(2, 70, 80, 1080, 2400, 1, 1);
    now += 100;
    input.mouse(1, 90, 100, 1080, 2400, 1, 0);

    assert.ok(sent.some((m) => m.a === 'd' && m.x === 50 && m.y === 60));
    assert.ok(sent.some((m) => m.a === 'u' && m.x === 90 && m.y === 100));

    Date.now = originalNow;
    console.log('phone-input-movement: passed');
})().catch((error) => {
    console.error(error);
    process.exit(1);
});
