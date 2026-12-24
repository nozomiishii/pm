export function formatInitScript(args: string[], scripts: Record<string, string>): string {
  const supported = Object.keys(scripts).join(", ");
  const [shell, ...extra] = args;

  if (!shell) {
    throw new Error(`Missing shell argument. Usage: pm init <shell> (supported: ${supported})`);
  }

  if (extra.length > 0) {
    throw new Error(`Unexpected arguments: ${extra.join(" ")}. Usage: pm init <shell>`);
  }

  if (!Object.hasOwn(scripts, shell)) {
    throw new Error(`Unsupported shell: ${shell} (supported: ${supported})`);
  }

  const script = scripts[shell];

  if (script === undefined) {
    throw new Error(`Unsupported shell: ${shell} (supported: ${supported})`);
  }

  return `${script.trimEnd()}\n`;
}
