export const formatJoinDate = (date) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))

export const compareValues = (left, right, direction) => {
  const first = typeof left === 'string' ? left.toLowerCase() : left
  const second = typeof right === 'string' ? right.toLowerCase() : right

  if (first < second) {
    return direction === 'asc' ? -1 : 1
  }

  if (first > second) {
    return direction === 'asc' ? 1 : -1
  }

  return 0
}
