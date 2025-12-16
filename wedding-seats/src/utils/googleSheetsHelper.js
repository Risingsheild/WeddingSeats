/**
 * Google Sheets Integration Helper
 * 
 * To use this with Google Sheets:
 * 1. Create a Google Sheet for your guest list
 * 2. Share the sheet and copy the share URL
 * 3. Replace SHEET_ID in the instructions below
 * 
 * Instructions for setup:
 * - Create a new Google Sheet
 * - Add these column headers: "Guest Name", "Table Number", "Rule Type", "Rule Details"
 * - Share the sheet (File > Share)
 * - Use the export CSV feature to save your data
 * - Import the CSV back by copying data from Google Sheets
 */

// Open Google Sheets with guest data template
export const openGoogleSheetsTemplate = () => {
    // This opens a new Google Sheets with headers ready for guest data
    const sheetsUrl = 'https://docs.google.com/spreadsheets/create';
    window.open(sheetsUrl, '_blank');

    // Show instructions
    alert(
        'A new Google Sheet will open. Here\'s how to set it up:\n\n' +
        '1. Add these column headers in row 1:\n' +
        '   - A: Guest Name\n' +
        '   - B: Table Number\n' +
        '   - C: Rule Type\n' +
        '   - D: Rule Details\n\n' +
        '2. Click Share and give others access\n' +
        '3. Use the "Export to CSV" button to download your seating plan\n\n' +
        'Tip: You can also import from a Google Sheet by downloading it as CSV ' +
        'and importing it back using the Guests tab.'
    );
};

// Helper to parse Google Sheets CSV data
export const parseGoogleSheetsCSV = (text) => {
    const lines = text.split('\n').filter(line => line.trim());
    // Skip header row (lines[0] contains: Guest Name, Table Number, Rule Type, Rule Details)

    const guests = [];
    for (let i = 1; i < lines.length; i++) {
        const row = lines[i].split(',').map(cell => cell.trim().replace(/^"(.*)"$/, '$1'));
        if (row[0]) {
            guests.push({
                name: row[0],
                originalTable: row[1] || '',
                rules: row[3] || '',
            });
        }
    }

    return guests;
};

// Generate a shareable URL instruction (manual for now, future enhancement for API)
export const generateSharableLink = (data) => {
    // For now, this generates a CSV that can be shared
    // Future: Could use Google Sheets API for direct integration
    const csv = [
        ['Guest Name', 'Table Number', 'Rule Type', 'Rule Details'],
        ...data.map(item => [
            item.name || '',
            item.table || 'Unassigned',
            item.ruleType || '',
            item.ruleDetails || ''
        ])
    ];

    return csv.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
};

export default {
    openGoogleSheetsTemplate,
    parseGoogleSheetsCSV,
    generateSharableLink
};
