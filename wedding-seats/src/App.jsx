import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import TabNavigation from './components/TabNavigation';
import GuestsTab from './components/GuestsTab';
import TablesTab from './components/TablesTab';
import RulesTab from './components/RulesTab';
import ArrangeTab from './components/ArrangeTab';
import ImportModal from './components/ImportModal';
import { parseCSV, extractGuestsFromCSV } from './utils/csvParser';
import { autoAssignSeats } from './utils/seatingAlgorithm';
import { colors, fonts } from './styles/theme';
import './styles/fonts.css';

const STORAGE_KEY = 'wedding-seating-data';
const DEFAULT_TABLES = [
  { id: 1, name: 'Table 1', capacity: 8, guests: [] },
  { id: 2, name: 'Table 2', capacity: 8, guests: [] },
  { id: 3, name: 'Table 3', capacity: 8, guests: [] },
];

export default function App() {
  // State management
  const [guests, setGuests] = useState([]);
  const [tables, setTables] = useState(DEFAULT_TABLES);
  const [rules, setRules] = useState([]);
  const [activeTab, setActiveTab] = useState('guests');
  const [assignmentLog, setAssignmentLog] = useState([]);

  // Guest form state
  const [newGuestName, setNewGuestName] = useState('');

  // Table form state
  const [newTableName, setNewTableName] = useState('');
  const [newTableCapacity, setNewTableCapacity] = useState(8);

  // Rule form state
  const [ruleType, setRuleType] = useState('do');
  const [rulePerson1, setRulePerson1] = useState('');
  const [rulePerson2, setRulePerson2] = useState('');

  // Import modal state
  const [showImportModal, setShowImportModal] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [importPreview, setImportPreview] = useState([]);
  const [nameColumn, setNameColumn] = useState(0);
  const fileInputRef = useRef(null);

  // Drag and drop state
  const [draggedGuest, setDraggedGuest] = useState(null);

  // Track if we've already loaded data to avoid re-loading
  const hasLoadedData = useRef(false);

  // Load data from localStorage on mount
  useEffect(() => {
    if (!hasLoadedData.current) {
      hasLoadedData.current = true;
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          const { guests: savedGuests, tables: savedTables, rules: savedRules } = parsed;
          // Initialize with saved data if available
          // The ref guard prevents cascading renders, so setState here is safe
          // eslint-disable-next-line react-hooks/set-state-in-effect
          if (savedGuests?.length > 0) setGuests(savedGuests);
          // eslint-disable-next-line react-hooks/set-state-in-effect
          if (savedTables?.length > 0) setTables(savedTables);
          // eslint-disable-next-line react-hooks/set-state-in-effect
          if (savedRules?.length > 0) setRules(savedRules);
        } catch (error) {
          console.error('Error loading saved data:', error);
        }
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    const dataToSave = { guests, tables, rules };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [guests, tables, rules]);

  // Export data as CSV for Google Sheets
  const exportToCSV = () => {
    const csv = [
      ['Guest Name', 'Table Number', 'Rule Type', 'Related To'],
      ...guests.map(guest => {
        const table = tables.find(t => t.guests.includes(guest.id));
        const relatedRules = rules.filter(r => r.person1 === guest.id || r.person2 === guest.id);
        const ruleText = relatedRules.map(r => {
          const otherPerson = r.person1 === guest.id ? r.person2 : r.person1;
          return `${r.type === 'do' ? 'Sit with' : 'Avoid'}: ${getGuestName(otherPerson)}`;
        }).join(' | ');

        return [
          guest.name,
          table ? table.name : 'Unassigned',
          ruleText || 'No rules',
          ''
        ];
      })
    ];
    const csvContent = csv.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wedding-seating-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Reset all data
  const resetAllData = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setGuests([]);
      setTables(DEFAULT_TABLES);
      setRules([]);
      setAssignmentLog([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };
  const addGuest = () => {
    if (newGuestName.trim()) {
      setGuests([...guests, { id: Date.now(), name: newGuestName.trim() }]);
      setNewGuestName('');
    }
  };

  const removeGuest = (id) => {
    setGuests(guests.filter(g => g.id !== id));
    setRules(rules.filter(r => r.person1 !== id && r.person2 !== id));
    setTables(tables.map(t => ({
      ...t,
      guests: t.guests.filter(gId => gId !== id)
    })));
  };

  // Table management
  const addTable = () => {
    const name = newTableName.trim() || `Table ${tables.length + 1}`;
    setTables([...tables, {
      id: Date.now(),
      name,
      capacity: newTableCapacity,
      guests: []
    }]);
    setNewTableName('');
    setNewTableCapacity(8);
  };

  const removeTable = (id) => {
    setTables(tables.filter(t => t.id !== id));
  };

  // Rule management
  const addRule = () => {
    if (rulePerson1 && rulePerson2 && rulePerson1 !== rulePerson2) {
      const exists = rules.some(r =>
        (r.person1 === parseInt(rulePerson1) && r.person2 === parseInt(rulePerson2)) ||
        (r.person1 === parseInt(rulePerson2) && r.person2 === parseInt(rulePerson1))
      );
      if (!exists) {
        setRules([...rules, {
          id: Date.now(),
          type: ruleType,
          person1: parseInt(rulePerson1),
          person2: parseInt(rulePerson2)
        }]);
      }
      setRulePerson1('');
      setRulePerson2('');
    }
  };

  const removeRule = (id) => {
    setRules(rules.filter(r => r.id !== id));
  };

  // Utility functions
  const getGuestName = (id) => {
    const guest = guests.find(g => g.id === id);
    return guest ? guest.name : 'Unknown';
  };

  // Import functions
  const handleCSVInput = (text) => {
    setCsvText(text);
    if (text.trim()) {
      const parsed = parseCSV(text);
      setImportPreview(parsed);
      setNameColumn(0);
    } else {
      setImportPreview([]);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (typeof text === 'string') {
          handleCSVInput(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const confirmImport = () => {
    const newGuests = extractGuestsFromCSV(importPreview, nameColumn, guests);
    setGuests([...guests, ...newGuests]);
    setShowImportModal(false);
    setCsvText('');
    setImportPreview([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const closeImportModal = () => {
    setShowImportModal(false);
    setCsvText('');
    setImportPreview([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Seating arrangement functions
  const handleAutoAssign = () => {
    const result = autoAssignSeats(guests, tables, rules, getGuestName);
    setTables(result.newTables);
    setAssignmentLog(result.log);
  };

  const clearAssignments = () => {
    setTables(tables.map(t => ({ ...t, guests: [] })));
    setAssignmentLog([]);
  };

  // Drag and drop functions
  const handleStartDrag = (guestId) => {
    setDraggedGuest(guestId);
  };

  const handleDropOnTable = (tableId) => {
    if (!draggedGuest) return;

    // Check if guest is already assigned to another table
    const existingTable = tables.find(t => t.guests.includes(draggedGuest));
    if (existingTable) {
      setTables(tables.map(t =>
        t.id === existingTable.id
          ? { ...t, guests: t.guests.filter(g => g !== draggedGuest) }
          : t
      ));
    }

    // Add guest to the target table if there's space
    const targetTable = tables.find(t => t.id === tableId);
    if (targetTable && targetTable.guests.length < targetTable.capacity) {
      setTables(tables.map(t =>
        t.id === tableId && !t.guests.includes(draggedGuest)
          ? { ...t, guests: [...t.guests, draggedGuest] }
          : t
      ));
    }

    setDraggedGuest(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const unassignedGuests = guests.filter(g =>
    !tables.some(t => t.guests.includes(g.id))
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.background.gradient,
      fontFamily: fonts.body,
      padding: '24px',
    }}>
      <Header
        onExportCSV={exportToCSV}
        onReset={resetAllData}
      />

      <TabNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {activeTab === 'guests' && (
          <GuestsTab
            guests={guests}
            newGuestName={newGuestName}
            onNewGuestNameChange={setNewGuestName}
            onAddGuest={addGuest}
            onRemoveGuest={removeGuest}
            onOpenImport={() => setShowImportModal(true)}
          />
        )}

        {activeTab === 'tables' && (
          <TablesTab
            tables={tables}
            newTableName={newTableName}
            newTableCapacity={newTableCapacity}
            onNewTableNameChange={setNewTableName}
            onNewTableCapacityChange={setNewTableCapacity}
            onAddTable={addTable}
            onRemoveTable={removeTable}
          />
        )}

        {activeTab === 'rules' && (
          <RulesTab
            guests={guests}
            rules={rules}
            ruleType={ruleType}
            rulePerson1={rulePerson1}
            rulePerson2={rulePerson2}
            onRuleTypeChange={setRuleType}
            onRulePerson1Change={setRulePerson1}
            onRulePerson2Change={setRulePerson2}
            onAddRule={addRule}
            onRemoveRule={removeRule}
            getGuestName={getGuestName}
          />
        )}

        {activeTab === 'arrange' && (
          <ArrangeTab
            guests={guests}
            tables={tables}
            assignmentLog={assignmentLog}
            unassignedGuests={unassignedGuests}
            onAutoAssign={handleAutoAssign}
            onClearAssignments={clearAssignments}
            onStartDrag={handleStartDrag}
            onDropOnTable={handleDropOnTable}
            onDragOver={handleDragOver}
            draggedGuest={draggedGuest}
            getGuestName={getGuestName}
          />
        )}
      </div>

      <div style={{
        marginTop: '40px',
        textAlign: 'center',
        color: colors.text.light,
        fontSize: '14px',
      }}>
        {guests.length} guests • {tables.length} tables • {rules.length} rules
      </div>

      <ImportModal
        isOpen={showImportModal}
        csvText={csvText}
        importPreview={importPreview}
        nameColumn={nameColumn}
        fileInputRef={fileInputRef}
        onClose={closeImportModal}
        onCSVTextChange={handleCSVInput}
        onFileUpload={handleFileUpload}
        onNameColumnChange={setNameColumn}
        onConfirmImport={confirmImport}
      />
    </div>
  );
}