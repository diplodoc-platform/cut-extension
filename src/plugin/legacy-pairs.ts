import type {CutPairingToken} from './helpers';

import {hasEmptyCutBody, matchCloseToken, matchOpenToken} from './helpers';

type Opening = {match: RegExpMatchArray; close?: number; next?: Opening};
type Queue = {first: Opening; last: Opening};

/**
 * Pair original boundaries in the order in which the legacy rule claimed closing markers.
 * Its four-token offset can skip a nested opener at the start of a body, so a stack of
 * syntactically nested markers would change the output. At the same scan depth the oldest
 * eligible opener claims the closer first. Later searches skip that claimed closer,
 * so their queue follows the scan to the next lower level without changing their order.
 * @param tokens - Original block tokens.
 * @returns Openings and their optional closing positions, or nothing when there are no openings.
 */
export function legacyPairs(tokens: readonly CutPairingToken[]) {
    const first = tokens.findIndex((_, index) => matchOpenToken(tokens, index));
    if (first < 0) return;

    const openings = new Map<number, Opening>();
    const waiting = new Map<number, Queue>();
    let level = 0;
    for (let i = first; i < tokens.length; i++) {
        // The original search starts four tokens after the opener, past the next block's first token.
        const ready = openings.get(i - 4);
        if (ready && ready.close === undefined) {
            enqueueOpenings(waiting, level, ready);
        }

        const match = matchOpenToken(tokens, i);
        if (match) {
            // An empty cut owns its adjacent closer and does not change the outer scan depth.
            const close = hasEmptyCutBody(tokens, i, match[2] || '') ? i + 3 : undefined;
            openings.set(i, {match, close});
            if (close === undefined) level++;
        } else if (openings.get(i - 3)?.close !== i && matchCloseToken(tokens, i)) {
            claimClosingMarker(waiting, level, i);
            level--;
        }
    }
    return openings;
}

function enqueueOpenings(waiting: Map<number, Queue>, level: number, first: Opening, last = first) {
    const queue = waiting.get(level);
    if (queue) {
        queue.last.next = first;
        queue.last = last;
    } else {
        waiting.set(level, {first, last});
    }
}

function claimClosingMarker(waiting: Map<number, Queue>, level: number, index: number) {
    const queue = waiting.get(level);
    if (!queue) return;

    queue.first.close = index;
    waiting.delete(level);
    // The remaining openings skip this closer and keep their order at the next lower level.
    if (queue.first.next) {
        enqueueOpenings(waiting, level - 1, queue.first.next, queue.last);
    }
}
