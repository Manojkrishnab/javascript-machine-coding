/* Sort array of objects by date / name / number */

const employees = [
  { name: "Kumar", salary: 50000, joined: "2024-02-10" },
  { name: "Ravi", salary: 35000, joined: "2023-08-01" },
  { name: "Anil", salary: 70000, joined: "2025-01-15" }
];

/* 
Sorting works by subtracting values; the sign of the result decides which item moves forward.
   a - b < 0  → a comes before b
   a - b > 0  → a comes after b
   a - b = 0  → no change
*/

employees.sort((a,b) => a.salary - b.salary);  // Sort by Number (salary): Ascending order
employees.sort((a,b) => b.salary - a.salary);  // Sort by Number (salary): Descending order

employees.sort((a,b) => a.name.localeCompare(b.name));  // Sort by Name (string)
employees.sort((a,b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));  // Sort by Name (string); Case-insensitive

employees.sort((a,b) => new Date(a.joined) - new Date(b.joined)); // Sort by Date
employees.sort((a,b) => new Date(b.joined) - new Date(a.joined)); // Latest first

console.log(employees);