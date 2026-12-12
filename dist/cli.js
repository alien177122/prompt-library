import { add, list, get, remove, update } from "./storage.js";
import { render, extractVars } from "./template.js";
const args = process.argv.slice(2);
const cmd = args[0];
function help() {
    console.log(`promptlib — prompt library

Commands:
  add <name> <template> [--tags t1,t2]
  list [--tag t]
  get <name>
  render <name> key=val ...
  update <name> <template>
  remove <name>
  vars <name>`);
}
switch (cmd) {
    case "add": {
        const name = args[1];
        const template = args[2];
        if (!name || !template) {
            console.error("Usage: add <name> <template>");
            process.exit(1);
        }
        const tagsIdx = args.indexOf("--tags");
        const tags = tagsIdx >= 0 ? args[tagsIdx + 1].split(",") : [];
        const p = add(name, template, tags);
        console.log(`Added prompt "${p.name}" (${p.id})`);
        break;
    }
    case "list": {
        const tagIdx = args.indexOf("--tag");
        const tag = tagIdx >= 0 ? args[tagIdx + 1] : undefined;
        const prompts = list(tag);
        for (const p of prompts)
            console.log(`${p.name} [${p.tags.join(",")}] v${p.version}`);
        console.log(`Total: ${prompts.length}`);
        break;
    }
    case "get": {
        const p = get(args[1]);
        if (!p) {
            console.error("Not found");
            process.exit(1);
        }
        console.log(p.template);
        break;
    }
    case "render": {
        const p = get(args[1]);
        if (!p) {
            console.error("Not found");
            process.exit(1);
        }
        const vars = {};
        for (let i = 2; i < args.length; i++) {
            const [k, ...rest] = args[i].split("=");
            vars[k] = rest.join("=");
        }
        console.log(render(p.template, vars));
        break;
    }
    case "vars": {
        const p = get(args[1]);
        if (!p) {
            console.error("Not found");
            process.exit(1);
        }
        console.log(extractVars(p.template).join("\n"));
        break;
    }
    case "update": {
        const p = update(args[1], args[2]);
        if (!p) {
            console.error("Not found");
            process.exit(1);
        }
        console.log(`Updated "${p.name}" to v${p.version}`);
        break;
    }
    case "remove": {
        if (!remove(args[1])) {
            console.error("Not found");
            process.exit(1);
        }
        console.log("Removed");
        break;
    }
    default:
        help();
}
