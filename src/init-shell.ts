/**
`pm init <shell>` の引数を検証し、対応するシェル統合スクリプトを返す。
引数不足・余分な引数・未対応シェルの場合はエラーを投げる。
出力末尾の改行は 1 つに揃える。
*/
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
