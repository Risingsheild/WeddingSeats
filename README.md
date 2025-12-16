# Wedding Seating Arrangement App

A beautiful, intuitive web application for planning wedding seating arrangements with constraint-based automatic seat assignment.

## Features

- 📝 **Guest Management** - Add, remove, and import guests from Google Sheets/CSV
- 🪑 **Table Configuration** - Create custom tables with variable capacities
- ❤️ **Seating Rules** - Define who should or shouldn't sit together
- ✨ **Auto-Assignment** - Intelligent algorithm that respects your rules
- 📊 **Visual Feedback** - See table arrangements and assignment logs
- 🎨 **Elegant Design** - Beautiful, wedding-appropriate interface

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library
- **Vanilla CSS** - No CSS frameworks, custom styling

## Project Structure

```
wedding-seating-app/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx
│   │   ├── TabNavigation.jsx
│   │   ├── GuestsTab.jsx
│   │   ├── TablesTab.jsx
│   │   ├── RulesTab.jsx
│   │   ├── ArrangeTab.jsx
│   │   └── ImportModal.jsx
│   ├── utils/               # Utility functions
│   │   ├── csvParser.js     # CSV parsing logic
│   │   └── seatingAlgorithm.js  # Auto-assignment algorithm
│   ├── styles/              # Styling
│   │   ├── fonts.css
│   │   └── theme.js         # Design tokens
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Usage Guide

### 1. Add Guests

- Navigate to the **Guests** tab
- Add guests manually one by one, or
- Click **Import** to upload a CSV from Google Sheets

#### Importing from Google Sheets:
1. Open your Google Sheet
2. Go to **File → Download → Comma-separated values (.csv)**
3. Click **Import** in the app
4. Upload the CSV or paste its contents
5. Select which column contains guest names
6. Click **Import**

### 2. Create Tables

- Go to the **Tables** tab
- Set table name and capacity (number of seats)
- Click **Add Table**

### 3. Define Rules

- Open the **Rules** tab
- Select two guests and choose:
  - **Should sit together** - They must be at the same table
  - **Shouldn't sit together** - They must be at different tables
- Click **Add Rule**

### 4. Auto-Assign Seats

- Navigate to the **Arrange** tab
- Click **Auto-Assign Seats**
- The algorithm will:
  - Group guests who must sit together
  - Place groups at optimal tables
  - Avoid placing conflicting guests together
  - Show you detailed logs of the process

## Algorithm Details

The seating algorithm uses a constraint-satisfaction approach:

1. **Build Constraint Maps** - Creates adjacency lists for positive and negative rules
2. **Form Groups** - Uses depth-first search to find connected components of guests who must sit together
3. **Optimize Placement** - Scores each potential table placement based on:
   - Capacity constraints
   - Rule violations (hard constraint)
   - Positive rule fulfillment (soft preference)
   - Table fill optimization
4. **Report Results** - Provides detailed logs and identifies any unresolvable conflicts

## Development

### Code Organization

- **Components** - Each tab is a separate component for maintainability
- **Utilities** - Business logic separated from UI
- **Theme System** - Centralized design tokens for consistency
- **Props vs State** - Components receive data via props, App.jsx manages state

### Adding New Features

1. Add utility functions in `src/utils/`
2. Create new components in `src/components/`
3. Import and integrate in `App.jsx`
4. Update theme if needed in `src/styles/theme.js`

## Deployment

### Deploy to GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to GitHub Pages
```

### Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Deploy!

## Contributing

Feel free to fork this project and submit pull requests!

## License

MIT License - feel free to use for your wedding or any other event!

## Acknowledgments

Built with love for couples planning their special day 💕
