# Contributing

Thank you for helping. Bug reports, fixes, translations and documentation are all welcome.

## Before you start

- Search the [open issues](https://github.com/lunoeditor/luno-editor-solid/issues) first.
- Open an issue before a large change, so we can agree on the approach.
- Problems in the editor itself belong in [luno-editor](https://github.com/lunoeditor/luno-editor/issues).

## Set up

The tests and the demo use two sibling checkouts:

```bash
git clone https://github.com/lunoeditor/luno-editor
git clone https://github.com/lunoeditor/luno-editor-theme
git clone https://github.com/lunoeditor/luno-editor-solid

cd luno-editor && npm install && npm run build && cd ..
cd luno-editor-theme && npm install && npm run build && cd ..
cd luno-editor-solid && npm install
```

## Check your change

```bash
npm run build
npm run typecheck
npm test
```

## Pull requests

- Keep one topic per pull request.
- Add a test for every fix.
- Add a line to `CHANGELOG.md` when users will notice the change.

By contributing you agree that your work is released under the [MIT license](./LICENSE).
