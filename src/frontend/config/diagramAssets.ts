import { fileURLToPath } from 'node:url';

/** Shared source, independent app outputs; static-copy also serves these in development. */
export function diagramAssetTargets(): Array<{ src: string; dest: string }> {
  return ['echarts.min.js', 'mermaid.min.js'].map(name => ({
    // Glob patterns use forward slashes on every platform; a Windows path with
    // backslashes is read as an escape sequence and matches nothing.
    src: fileURLToPath(new URL(`../packages/diagram-runtime/assets/${name}`, import.meta.url)).split('\\').join('/'),
    dest: '.',
  }));
}
