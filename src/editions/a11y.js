// Shared keyboard helpers for exclusive tablists (selection follows focus).

export function onExclusiveTabKeyDown(event, items, currentId, setId, getId = (item) => item.id ?? item.key) {
  const keys = items.map(getId);
  const index = keys.indexOf(currentId);
  if (index < 0) return;

  let next = index;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    next = (index + 1) % keys.length;
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    next = (index - 1 + keys.length) % keys.length;
  } else if (event.key === 'Home') {
    next = 0;
  } else if (event.key === 'End') {
    next = keys.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  setId(keys[next]);
  const tabs = event.currentTarget.querySelectorAll('[role="tab"]');
  tabs[next]?.focus();
}
