/**
 * Build adjacency maps for seating constraints
 * @param {Array} guests - Array of guest objects
 * @param {Array} rules - Array of rule objects
 * @returns {Object} Object with mustSitWith and mustNotSitWith maps
 */
export function buildConstraintMaps(guests, rules) {
    const mustSitWith = {};
    const mustNotSitWith = {};

    guests.forEach(g => {
        mustSitWith[g.id] = [];
        mustNotSitWith[g.id] = [];
    });

    rules.forEach(r => {
        if (r.type === 'do') {
            mustSitWith[r.person1].push(r.person2);
            mustSitWith[r.person2].push(r.person1);
        } else {
            mustNotSitWith[r.person1].push(r.person2);
            mustNotSitWith[r.person2].push(r.person1);
        }
    });

    return { mustSitWith, mustNotSitWith };
}

/**
 * Build groups of guests who must sit together
 * @param {Array} guests - Array of guest objects
 * @param {Object} mustSitWith - Map of guest IDs to their required companions
 * @returns {Array} Array of guest ID groups
 */
export function buildGuestGroups(guests, mustSitWith) {
    const groups = [];
    const visited = new Set();

    const buildGroup = (guestId, group) => {
        if (visited.has(guestId)) return;
        visited.add(guestId);
        group.push(guestId);

        mustSitWith[guestId]?.forEach(friendId => {
            if (!visited.has(friendId)) {
                buildGroup(friendId, group);
            }
        });
    };

    guests.forEach(g => {
        if (!visited.has(g.id)) {
            const group = [];
            buildGroup(g.id, group);
            groups.push(group);
        }
    });

    return groups;
}

/**
 * Calculate a score for placing a group at a table
 * @param {Array} group - Array of guest IDs in the group
 * @param {Object} table - Table object with guests array
 * @param {Object} mustSitWith - Map of positive constraints
 * @param {Object} mustNotSitWith - Map of negative constraints
 * @returns {number|null} Score (higher is better), or null if placement violates constraints
 */
export function calculatePlacementScore(group, table, mustSitWith, mustNotSitWith) {
    // Check if group fits
    if (table.guests.length + group.length > table.capacity) {
        return null;
    }

    let score = 0;
    let hasConflict = false;

    group.forEach(guestId => {
        table.guests.forEach(seatedId => {
            // Check for conflicts (deal breaker)
            if (mustNotSitWith[guestId]?.includes(seatedId)) {
                hasConflict = true;
            }
            // Bonus for fulfilling positive constraints
            if (mustSitWith[guestId]?.includes(seatedId)) {
                score += 10;
            }
        });
    });

    if (hasConflict) return null;

    // Prefer emptier tables for large groups, fuller tables for small groups
    const remainingSpace = table.capacity - table.guests.length;
    score += remainingSpace * (group.length > 3 ? 1 : -0.5);

    return score;
}

/**
 * Find the best table for a group
 * @param {Array} group - Array of guest IDs
 * @param {Array} tables - Array of table objects
 * @param {Object} constraints - Object with mustSitWith and mustNotSitWith
 * @returns {Object|null} Best table or null if none found
 */
export function findBestTableForGroup(group, tables, constraints) {
    let bestTable = null;
    let bestScore = -Infinity;

    tables.forEach(table => {
        const score = calculatePlacementScore(
            group,
            table,
            constraints.mustSitWith,
            constraints.mustNotSitWith
        );

        if (score !== null && score > bestScore) {
            bestScore = score;
            bestTable = table;
        }
    });

    return bestTable;
}

/**
 * Count rule violations in the current seating arrangement
 * @param {Array} tables - Array of table objects with guests
 * @param {Object} mustNotSitWith - Map of negative constraints
 * @returns {number} Number of violations
 */
export function countViolations(tables, mustNotSitWith) {
    let violations = 0;

    tables.forEach(table => {
        table.guests.forEach(g1 => {
            table.guests.forEach(g2 => {
                if (g1 !== g2 && mustNotSitWith[g1]?.includes(g2)) {
                    violations++;
                }
            });
        });
    });

    // Divide by 2 because each violation is counted twice
    return violations / 2;
}

/**
 * Main algorithm to auto-assign guests to tables
 * @param {Array} guests - Array of guest objects
 * @param {Array} tables - Array of table objects
 * @param {Array} rules - Array of rule objects
 * @param {Function} getGuestName - Function to get guest name by ID
 * @returns {Object} Object with newTables array and log array
 */
export function autoAssignSeats(guests, tables, rules, getGuestName) {
    const log = [];
    const newTables = tables.map(t => ({ ...t, guests: [] }));

    // Build constraint maps
    const constraints = buildConstraintMaps(guests, rules);

    // Build groups of guests who must sit together
    const groups = buildGuestGroups(guests, constraints.mustSitWith);

    // Sort groups by size (largest first) for better placement
    groups.sort((a, b) => b.length - a.length);

    log.push(`📋 Found ${groups.length} guest group(s) based on "must sit together" rules`);

    // Assign each group to the best available table
    groups.forEach(group => {
        const groupNames = group.map(id => getGuestName(id)).join(', ');

        const bestTable = findBestTableForGroup(group, newTables, constraints);

        if (bestTable) {
            group.forEach(gId => bestTable.guests.push(gId));
            log.push(`✅ Placed [${groupNames}] at ${bestTable.name}`);
        } else {
            log.push(`⚠️ Could not place [${groupNames}] - no suitable table found`);
        }
    });

    // Check for violations
    const violations = countViolations(newTables, constraints.mustNotSitWith);

    if (violations > 0) {
        log.push(`❌ ${violations} "don't sit together" rule(s) were violated`);
    } else {
        log.push(`🎉 All rules satisfied!`);
    }

    return { newTables, log };
}