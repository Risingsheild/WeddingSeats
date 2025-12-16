# Wedding Seating Planner

A modern web application for organizing and arranging wedding guest seating. This tool helps streamline the process of importing guest lists, creating table assignments, and managing seating arrangements with custom rules and constraints.

## Features

- **Guest Management**: Import and manage guest lists with support for CSV files
- **Table Arrangement**: Create and organize table configurations with customizable capacity
- **Seating Algorithm**: Intelligent algorithm that automatically arranges guests based on preferences and constraints
- **Custom Rules**: Define seating rules and constraints (e.g., keep couples together, separate certain guests), organized by person for easy management
- **Interactive UI**: Tab-based interface for easy navigation between different planning stages
- **Real-time Updates**: See seating changes instantly as you adjust settings
- **Drag-and-Drop Assignment**: Drag unassigned guests directly onto tables
- **Data Persistence**: Your data is automatically saved to your browser's local storage
- **CSV Export**: Export seating arrangements as CSV for use in Google Sheets or other tools

## Data Storage & Synchronization

### Local Storage (Default)
- Your seating data is automatically saved to your browser's local storage
- Data persists between sessions - your guest list, tables, and rules are saved automatically
- No external accounts or setup required
- Perfect for personal planning

### Google Sheets Integration
- **Export to CSV**: Click the "Export to CSV" button in the header to download your data
- **Import from Google Sheets**: 
  1. Create a Google Sheet with your guest data
  2. Download it as CSV
  3. Use the Guests tab import feature to load it
- **Easy Sharing**: Share your CSV exports with other organizers

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and development server
- **Lucide React** - Icon library
- **CSS** - Styling with custom theme support
- **Local Storage** - Browser-based data persistence

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd wedding-seats
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open your browser and navigate to \`http://localhost:5173\`

## Build for Production

\`\`\`bash
npm run build
\`\`\`

Output files will be in the \`dist/\` directory.

## Project Structure

\`\`\`
src/
├── components/
│   ├── ArrangeTab.jsx       # Seating arrangement interface with drag-drop
│   ├── GuestsTab.jsx        # Guest management
│   ├── Header.jsx           # Application header with export/reset buttons
│   ├── ImportModal.jsx      # CSV import functionality
│   ├── RulesTab.jsx         # Custom seating rules (grouped by person)
│   ├── TablesTab.jsx        # Table configuration
│   └── TabNavigation.jsx    # Tab navigation
├── utils/
│   ├── csvParser.js         # CSV file parsing
│   ├── seatingAlgorithm.js  # Core seating logic
│   └── googleSheetsHelper.js # Google Sheets integration helpers
├── styles/
│   ├── fonts.css            # Font definitions
│   └── theme.js             # Theme configuration
├── App.jsx                  # Main app component with state management
└── main.jsx                 # Entry point
\`\`\`

## Usage

### 1. Import Guests
- Use the Guests Tab to add guests manually or
- Use the Import Modal to upload a CSV file with guest information

### 2. Create Tables
- Define your table configurations in the Tables Tab
- Specify capacity and layout preferences

### 3. Set Rules
- Configure seating rules and constraints in the Rules Tab
- Rules are automatically grouped by person for easy management
- Define who should sit together or who should be separated

### 4. Arrange Seating
- Use the Arrange Tab to view your guest seating plan
- **Drag-and-drop**: Drag unassigned guests from the guest bank directly onto tables
- Or use the "Auto-Assign Seats" button for automatic arrangement
- The algorithm will create optimal arrangements based on your rules

### 5. Export & Share
- Click "Export to CSV" to download your seating plan
- Share the CSV with others or import it into Google Sheets
- Your data is automatically saved locally

## Data Management

### Automatic Saving
- All changes are automatically saved to your browser's local storage
- Close and reopen the app - your data will still be there

### Manual Reset
- Click the "Reset" button in the header to clear all data
- This will remove all guests, tables, rules, and assignments
- **Warning**: This action cannot be undone

### Backup & Export
- Regularly export your data as CSV for backup
- CSV files can be imported back into the app or used in spreadsheets

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run lint\` - Run ESLint
- \`npm run preview\` - Preview production build locally

## Tips for Best Results

1. **Start with guests**: Import or add all your guests first
2. **Define tables**: Create your table configurations
3. **Set priorities**: Add rules for your most important constraints first
4. **Test arrangements**: Try the auto-assign feature and adjust as needed
5. **Manual fine-tuning**: Use drag-and-drop to move guests between tables
6. **Save regularly**: Your data saves automatically, but export periodically for backup

## Troubleshooting

**Lost data?**
- Check if your browser's local storage was cleared
- Try importing your last exported CSV file

**Guest not appearing?**
- Make sure the guest name is spelled correctly
- Check that the guest was actually added in the Guests tab

**Rules not working?**
- Verify both guests exist and are in your guest list
- Make sure the rule type (should/shouldn't sit) is set correctly

## License

This project is open source and available under the MIT License.
