# Repository instructions

## Repository state

* Treat this repository as a minimal scaffold. At present, the tracked source is [README.md](../README.md), and no application framework or build system is established.
* Do not assume React, Next.js, a package manager, a build command, or test infrastructure exists. Inspect the repository before choosing tooling.
* Keep changes focused; do not introduce dependencies or framework scaffolding unless the request requires it.

## Working in the repository

* Read relevant existing files before editing and follow any conventions they establish.
* Preserve unrelated user changes and make only intentional edits.
* Use direct, readable implementation choices. Avoid abstractions or configuration for a one-off change.
* Prefer existing repository scripts and tools. Before building or testing, check for `package.json`, `Makefile`, `pyproject.toml`, `Cargo.toml`, `pom.xml`, `build.gradle`, or an equivalent manifest.

## Site files and GitHub publishing

* If asked to add or publish the website but its source files are not present, ask the user to provide the files or a ZIP. Do not invent a replacement site or claim missing files were uploaded.
* Inspect user-provided archives before integrating them, and preserve existing repository files and user changes.
* Verify local changes, commits, and remote GitHub state separately; do not claim code is on GitHub unless the remote state confirms it.
* Do not push code or change repository settings, including visibility, without the user's explicit authorization. You may explain the steps or risks and ask before making such changes.

## Documentation

* Keep [README.md](../README.md) accurate and concise.
* If a buildable application is added, document setup, development, build, and test commands in `README.md`.
* Update directly related documentation when behavior or public usage changes.

## Validation

* Run the smallest relevant existing validation command.
* If no build or test tooling exists, report that explicitly rather than inventing a validation step.
* Review the final diff and ensure it contains no unrelated files or changes.
