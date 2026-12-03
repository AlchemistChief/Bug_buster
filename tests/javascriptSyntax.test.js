import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function javascriptFiles(directory) {
    const result = [];
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const fullPath = join(directory, entry.name);
        if (entry.isDirectory()) result.push(...javascriptFiles(fullPath));
        else if (entry.isFile() && entry.name.endsWith(".js")) result.push(fullPath);
    }
    return result;
}

test("all application and test JavaScript files pass the Node syntax parser", () => {
    const files = [
        ...javascriptFiles(join(projectRoot, "public", "scripts")),
        ...javascriptFiles(join(projectRoot, "tests"))
    ];

    for (const file of files) {
        try {
            execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
        } catch (error) {
            const details = error.stderr?.toString() || error.stdout?.toString() || error.message;
            assert.fail(`${file} failed syntax validation:\n${details}`);
        }
    }
    assert.ok(files.length > 0);
});
