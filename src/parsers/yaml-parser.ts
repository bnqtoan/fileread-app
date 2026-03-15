import yaml from 'js-yaml';

export function parseYaml(content: string): unknown {
  try {
    return yaml.load(content);
  } catch (error) {
    throw new Error(`Invalid YAML: ${(error as Error).message}`);
  }
}

export function isValidYaml(content: string): boolean {
  try {
    yaml.load(content);
    return true;
  } catch {
    return false;
  }
}
