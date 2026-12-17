export function validateTask(values) {
  const errors = {};
  if (!values.title || !values.title.trim()) errors.title = 'Add a task title.';
  else if (values.title.trim().length < 3) errors.title = 'Use at least 3 characters.';
  if (values.dueDate) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(values.dueDate);
    if (!match) errors.dueDate = 'Use YYYY-MM-DD.';
    else {
      const [, year, month, day] = match.map(Number);
      const parsed = new Date(year, month - 1, day);
      if (parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) errors.dueDate = 'Enter a real calendar date.';
    }
  }
  return errors;
}
