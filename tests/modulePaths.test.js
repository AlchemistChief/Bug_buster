import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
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

test("all local JavaScript import paths resolve to an existing file", () => {
    const sourceFiles = [
        ...javascriptFiles(join(projectRoot, "public", "scripts")),
        ...javascriptFiles(join(projectRoot, "tests"))
    ];
    const importPattern = /from\s+["'](\.[^"']+)["']/g;
    const missing = [];

    for (const sourceFile of sourceFiles) {
        const source = readFileSync(sourceFile, "utf8");
        for (const match of source.matchAll(importPattern)) {
            const importedPath = resolve(dirname(sourceFile), match[1]);
            if (!existsSync(importedPath)) {
                missing.push(`${sourceFile}: ${match[1]}`);
            }
        }
    }

    assert.deepEqual(missing, []);
});
