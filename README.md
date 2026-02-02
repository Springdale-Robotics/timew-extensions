# timew-extensions

## Classification
Custom extension modules for Timewarrior time tracking software.

## Contents
```
extensions/
├── sheets.js   - Timesheet output formatter
├── stable.js   - Stable output formatter
├── table.js    - Tabular output formatter
```

## Requirements
- Timewarrior
- Node.js

## Installation Protocol
```
./setup.sh
```
Extensions will be symlinked to `~/.timewarrior/extensions/`.

## Removal Protocol
```
./setup.sh clean
```

## Execution
```
timew report <extension_name>
```

## Status
Operational.
