// Modules & async, line for line with the PHP. Run it with `node examples/ts/modules-async.ts`.

import { setTimeout as wait } from 'node:timers/promises';

async function fetchTitle(id: number): Promise<string> {
    await wait(10); // stands in for the network, so this runs offline

    if (id < 1) {
        throw new Error('Todo not found');
    }

    return `Todo ${id}`;
}

try {
    await fetchTitle(0);
} catch (error) {
    console.log(error instanceof Error ? error.message : 'unknown');
}

console.log(await Promise.all([fetchTitle(1), fetchTitle(2)]));
