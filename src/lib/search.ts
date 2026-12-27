export function matchesSearch(query: string, values: Array<string | undefined>) {
  const normalizedQuery = query.trim().toLocaleLowerCase("nl-NL");

  if (!normalizedQuery) {
    return true;
  }

  return values.some((value) =>
    Boolean(value?.toLocaleLowerCase("nl-NL").includes(normalizedQuery)),
  );
}
