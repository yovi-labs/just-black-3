# Just Black 3 — Pure Black, Purple & Neon Syntax Theme

A pure black VS Code theme with vibrant syntax highlighting, purple accents, and a clean development interface. Created by Anas Masti.

## Features

- Pure black editor, Explorer, title bar, status bar, and terminal.
- Purple focus and selection accents, with neon green for functions and additions.
- The original 19 custom TextMate rules, including bold imports and exports and bold italic built-in functions and storage keywords.
- Semantic highlighting for JavaScript and TypeScript, including JSX and TSX.
- Coordinated search matches, bracket colors, Git diffs, command palette, and terminal ANSI colors.

## Installation

1. In VS Code 1.96 or later, open **Extensions**. Choose **Install from VSIX…** from the Extensions menu and select `just-black-3-1.0.0.vsix`.
2. Open **Preferences: Color Theme** from the Command Palette and select **Just Black 3**.

From a terminal:

```sh
code --install-extension just-black-3-1.0.0.vsix
```

## Screenshots

### React and TypeScript

![Just Black 3 in the VS Code Extension Development Host with a React TSX component](assets/screenshots/react-tsx.jpg)

### Angular template

![Just Black 3 in the VS Code Extension Development Host with an Angular template](assets/screenshots/angular.jpg)

## Palette

| Purpose | Hex |
| --- | --- |
| Editor background | `#000000` |
| Imports, exports, and primary UI accents | `#a461fc` |
| Functions and secondary accents | `#6efc99` |
| Tags and control keywords | `#fc3f78` |
| Numbers and built-in functions | `#fafc84` |
| Types and classes | `#6ab9fa` |
| Object properties | `#BB77FF` |
| Variables and parameters | `#d4d3d3` |
| JSX children and editor text | `#e4e2e2` |
| Strings with alpha | `#ffdfb0e3` |

## Language coverage

Review files in [examples](examples) for JavaScript, TypeScript, JSX, TSX, Angular HTML, HTML, CSS, SCSS, JSON, YAML, Markdown, Python, Java, SQL, shell scripts, and Dockerfiles.

### Known limitations

- Angular-specific scopes depend on [Angular Language Service](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template). The built-in HTML grammar still highlights standard HTML.
- Semantic highlighting depends on what each language service emits. User theme overrides and other grammar extensions can affect the result. Use **Developer: Inspect Editor Tokens and Scopes** to see the applied rule.
- The examples are files for inspecting syntax, including a React component and Angular template. They can be opened individually in VS Code.

## Credits and settings history

Anas Masti created the custom palette and standalone extension. The project began as custom VS Code settings for [Just Black by nur](https://marketplace.visualstudio.com/items?itemName=nur.just-black). Just Black 3 is independently maintained by Anas Masti.

The [original settings](vs-code-all-settings.json) preserve the custom TextMate rules, the original three activity-bar colors, and personal preferences such as formatters, fonts, icon themes, sidebar position, and bracket settings. The theme applies those syntax rules directly and uses `#a461fc` for the active activity bar. The archived settings can still be used as a reference for applying the `[Just Black]` overrides to nur’s theme.

Nur’s [source](https://github.com/nurmohammed840/extension.vsix/tree/master/Just-Black) includes an [MIT license](https://github.com/nurmohammed840/extension.vsix/blob/master/Just-Black/LICENSE), which permits modification and redistribution subject to its notice requirements. The distributed package uses an independently authored workbench palette and logo alongside Anas Masti’s custom rules.

## Contributing

1. Install Node.js 24 and run `npm ci`.
2. Open the repository in VS Code and press **F5** to launch the Extension Development Host. Select **Just Black 3** and open the relevant example.
3. Run `npm run validate` to check legacy rules, colors, selectors, and assets. Run `npm run package` to create the VSIX.
4. Include a before-and-after screenshot and the relevant scopes when proposing a visual change.

The [GitHub Actions workflow](https://github.com/yovi-labs/just-black-3/actions/workflows/release.yml) packages and uploads a VSIX on manual dispatch or a `v*` tag. Marketplace publication is a separate, deliberate release step.

## Marketplace release

1. In the [Marketplace publisher portal](https://marketplace.visualstudio.com/manage), select **Create publisher**. Enter a unique publisher ID and a display name that identifies your organization or yourself. Replace `replace-with-publisher-id` in `package.json` with that exact ID. Keep the publisher ID and extension `name` stable for updates.
2. Review the public listing name. **Just Black 3** can read as a numbered sequel to nur’s extension. **Midnight Violet Neon** is a distinct naming option if you decide to rename before publishing. Settle the name and matching metadata before the first Marketplace release.
3. Run `npm ci` and `npm run package`. Install the resulting VSIX locally and select the theme. For manual publication, use **New extension → Visual Studio Code** in the publisher portal and upload that reviewed VSIX.
4. For CLI publication while global PATs are supported, open **Azure DevOps → User settings → Personal access tokens → New Token**. Choose **All accessible organizations**, set a short expiration, and grant **Marketplace → Manage**. Enter the token at the interactive login prompt. Keep credentials out of Git, logs, and command arguments.

   ```sh
   npx vsce login YOUR_PUBLISHER_ID
   npx vsce publish --packagePath just-black-3-1.0.0.vsix
   ```

5. Microsoft says Azure DevOps global PATs retire on **December 1, 2026**. For authenticated CLI releases after retirement, configure a Marketplace **Trusted Publishing** policy for a dedicated, explicitly approved GitHub Actions job. Match the repository owner `yovi-labs`, repository `just-black-3`, workflow filename, and release environment in the policy. Grant the publishing job `id-token: write` and `contents: read`, then run `npx vsce publish --oidc` in that job. The publisher portal also supports manual VSIX upload.
6. For updates, add a changelog entry and run `npm version patch --no-git-tag-version`, or use `minor` or `major` as appropriate. Validate, package, and test the new VSIX, then publish it with the updated filename. Use a matching `vMAJOR.MINOR.PATCH` tag if you want the GitHub Actions artifact.

See Microsoft’s [Publishing Extensions guide](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) for publisher setup and authentication.

## License

[MIT](LICENSE) © Anas Masti.
