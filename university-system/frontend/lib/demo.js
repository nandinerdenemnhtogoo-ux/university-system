export function makeMany(courses, n = 60) {
  if (!courses.length) return [];
  return Array.from({ length: n }, (_, i) => {
    const c = courses[i % courses.length];
    return { ...c, id: i + 1, name: `${c.name} #${i + 1}` };
  });
}