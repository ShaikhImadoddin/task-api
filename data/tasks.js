// In-memory array to store tasks (resets whenever the server restarts)
const tasks = [
  {
    id: 1,
    title: "Pay electricity bill",
    description: "Pay this month's home electricity bill online before the due date",
    status: "completed",
    createdAt: "2026-11-27T10:00:00.000Z"
  },
  {
    id: 2,
    title: "Buy groceries",
    description: "Pick up milk, bread, tomatoes, and fruits from the market",
    status: "pending",
    createdAt: "2026-11-27T10:30:00.000Z"
  }
];

let nextId = 3;

function getNextId() {
  return nextId++;
}

module.exports = { tasks, getNextId };