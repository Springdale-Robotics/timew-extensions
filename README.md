# timew-extensions

## Classification
Custom extension modules for Timewarrior time tracking software.

## Contents
```
extensions/
├── sheets.js   - Timesheet output formatter
├── stable.js   - Simplified table output formatter
├── table.js    - Detailed table output formatter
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

## Output Examples

### table
Detailed view with ID, tag, separate date/time columns.
```
timew report table
┌────────────┬────────────┬────────────────────────┬──────────┬────────────────────────────────────────────┐
│ What       │ Date       │ Time                   │ Duration │ Annotation                                 │
├────────────┼────────────┼────────────────────────┼──────────┼────────────────────────────────────────────┤
│ @1 work    │ Feb 2      │ 2:00am - 4:30am        │ 2h 30m   │ Morning standup and code review            │
├────────────┼────────────┼────────────────────────┼──────────┼────────────────────────────────────────────┤
│ @2 work    │ Feb 2      │ 5:00am - 6:30am        │ 1h 30m   │ Sprint planning session                    │
├────────────┼────────────┼────────────────────────┼──────────┼────────────────────────────────────────────┤
│ @3 work    │ Feb 2      │ 7:00am - 10:00am       │ 3h 00m   │ Implement user auth feature                │
└────────────┴────────────┴────────────────────────┴──────────┴────────────────────────────────────────────┘

Total: 7h 00m
```

### stable
Compact view with combined date/time column.
```
timew report stable
┌────────────────────────────┬──────────┬──────────────────────────────────────────────────┐
│ When                       │ Duration │ Annotation                                       │
├────────────────────────────┼──────────┼──────────────────────────────────────────────────┤
│ Feb 2 2:00am-4:30am        │ 2h 30m   │ Morning standup and code review                  │
├────────────────────────────┼──────────┼──────────────────────────────────────────────────┤
│ Feb 2 5:00am-6:30am        │ 1h 30m   │ Sprint planning session                          │
├────────────────────────────┼──────────┼──────────────────────────────────────────────────┤
│ Feb 2 7:00am-10:00am       │ 3h 00m   │ Implement user auth feature                      │
└────────────────────────────┴──────────┴──────────────────────────────────────────────────┘

Total: 7h 00m
```

## Status
Operational.
