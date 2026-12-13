# prompt-library

Store, version, and share LLM prompts with variables and A/B tests.

## Features

- Prompt templates with `{{variables}}`
- Version history
- Tagging and search
- A/B test variants (planned)
- Export to JSON

## Quick start

```bash
npm install
npx promptlib add "Summarize: {{text}}" --tags summary
npx promptlib list
npx promptlib render <name> text="hello world"
npx promptlib vars <name>
```

## License

MIT