const XLSX = require('xlsx');
const path = require('path');

const data = [
  ['Seniority', 'Years', 'Availability'],
  ['junior', 2, true],
  ['senior', 5, false],
  ['junior', 1, true],
  ['senior', 8, false],
  ['junior', 3, true],
  ['senior', 10, false],
  ['junior', 0, true],
  ['senior', 12, true],
  ['junior', 4, false],
  ['senior', 7, true]
];

const wb = XLSX.utils.book_new();
const ws = XLSX.utils.aoa_to_sheet(data);
XLSX.utils.book_append_sheet(wb, ws, 'Candidates');

const filePath = path.join(__dirname, 'sample-candidates.xlsx');
XLSX.writeFile(wb, filePath);

console.log('Sample Excel file created successfully!');
console.log(`File location: ${filePath}`);
