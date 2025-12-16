/**
 * Parse CSV text into a 2D array
 * @param {string} text - CSV text to parse
 * @returns {string[][]} Parsed CSV data as 2D array
 */
export function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/);
    const result = [];

    for (const line of lines) {
        const row = [];
        let current = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                row.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        row.push(current.trim());

        // Only include rows that have at least one non-empty cell
        if (row.some(cell => cell !== '')) {
            result.push(row);
        }
    }

    return result;
}

/**
 * Check if a row looks like a header row
 * @param {string[]} row - First row of CSV data
 * @param {number} nameColumn - Index of the name column
 * @returns {boolean} True if row appears to be a header
 */
export function isHeaderRow(row, nameColumn) {
    const nameCell = row[nameColumn]?.toLowerCase() || '';
    return nameCell.includes('name');
}

/**
 * Extract guest names from parsed CSV data
 * @param {string[][]} csvData - Parsed CSV data
 * @param {number} nameColumn - Index of column containing names
 * @param {Array} existingGuests - Array of existing guests to check for duplicates
 * @returns {Array} Array of new guest objects
 */
export function extractGuestsFromCSV(csvData, nameColumn, existingGuests = []) {
    if (csvData.length === 0) return [];

    // Skip header row if present
    const startRow = isHeaderRow(csvData[0], nameColumn) ? 1 : 0;

    const newGuests = [];
    for (let i = startRow; i < csvData.length; i++) {
        const name = csvData[i]?.[nameColumn]?.trim();

        // Skip empty names and duplicates
        if (name && !existingGuests.some(g => g.name.toLowerCase() === name.toLowerCase())) {
            newGuests.push({
                id: Date.now() + i,
                name,
            });
        }
    }

    return newGuests;
}