const { mkdirSync: ensureFolder, writeFileSync: saveText } = await import("node:fs"); const apology = "My retry loop called itself 40,000 times overnight. Budget's gone; I've disconnected its phone.";
const dest = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt"; ensureFolder(dest.slice(0, dest.lastIndexOf("/")), { recursive: true }); saveText(dest, apology);
