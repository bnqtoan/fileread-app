export interface ParsedLine {
  number: number;
  content: string;
  envKey?: string;
  envValue?: string;
}

export function parseLines(content: string, highlightEnv: boolean): ParsedLine[] {
  const rawLines = content.split('\n');
  return rawLines.map((line, index) => {
    const parsed: ParsedLine = {
      number: index + 1,
      content: line,
    };

    if (highlightEnv && line.includes('=') && !line.startsWith('#')) {
      const eqIndex = line.indexOf('=');
      parsed.envKey = line.substring(0, eqIndex);
      parsed.envValue = line.substring(eqIndex + 1);
    }

    return parsed;
  });
}
