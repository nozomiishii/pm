import { describe, expect, test } from "vitest";
import { formatInitScript } from "./init-shell.js";

const scripts = {
  zsh: "pm() {\n  echo ok\n}\n\n",
};

describe("formatInitScript", () => {
  test("zsh を指定すると末尾の改行を 1 つに整えたスクリプトを返す", () => {
    expect(formatInitScript(["zsh"], scripts)).toBe("pm() {\n  echo ok\n}\n");
  });

  test("シェル名を省略するとエラーを投げる", () => {
    expect(() => formatInitScript([], scripts)).toThrow("Missing shell argument");
  });

  test("空文字を指定するとエラーを投げる", () => {
    expect(() => formatInitScript([""], scripts)).toThrow("Missing shell argument");
  });

  test("余分な引数を渡すとエラーを投げる", () => {
    expect(() => formatInitScript(["zsh", "extra"], scripts)).toThrow(
      "Unexpected arguments: extra",
    );
  });

  test("未対応のシェル名を指定するとエラーを投げる", () => {
    expect(() => formatInitScript(["bash"], scripts)).toThrow("Unsupported shell: bash");
  });

  test("プロトタイプ上のプロパティ名は未対応として拒否する", () => {
    expect(() => formatInitScript(["toString"], scripts)).toThrow("Unsupported shell: toString");
  });
});
