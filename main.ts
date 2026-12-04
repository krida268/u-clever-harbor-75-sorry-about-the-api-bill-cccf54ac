const { mkdirSync: ensureFolder, writeFileSync: saveText } = await import("node:fs");
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; ensureFolder(folder, { recursive: true }); saveText(folder + "/entry.txt", "Sorry — I spawned two subagents to save tokens. They negotiated all night. Budget's gone; they did reach agreement.");
