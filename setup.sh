#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_DIR="$SCRIPT_DIR/extensions"
EXT_DIR="$HOME/.timewarrior/extensions"

if [ "$1" = "clean" ]; then
    removed=()
    for ext_path in "$SRC_DIR"/*; do
        [ -f "$ext_path" ] || continue
        ext="$(basename "$ext_path")"
        if [ -L "$EXT_DIR/$ext" ] || [ -f "$EXT_DIR/$ext" ]; then
            rm "$EXT_DIR/$ext"
            echo "Removed: $EXT_DIR/$ext"
            removed+=("${ext%.*}")
        fi
    done
    if [ ${#removed[@]} -gt 0 ]; then
        echo "Cleaned: ${removed[*]}"
    else
        echo "No extensions to remove"
    fi
    exit 0
fi

mkdir -p "$EXT_DIR"

installed=()

for ext_path in "$SRC_DIR"/*; do
    [ -f "$ext_path" ] || continue
    ext="$(basename "$ext_path")"

    if [ -L "$EXT_DIR/$ext" ]; then
        echo "Removing existing symlink for $ext..."
        rm "$EXT_DIR/$ext"
    elif [ -f "$EXT_DIR/$ext" ]; then
        echo "Backing up existing $ext to $ext.bak..."
        mv "$EXT_DIR/$ext" "$EXT_DIR/$ext.bak"
    fi

    ln -s "$ext_path" "$EXT_DIR/$ext"
    echo "Installed: $EXT_DIR/$ext -> $ext_path"
    installed+=("${ext%.*}")
done

if [ ${#installed[@]} -gt 0 ]; then
    echo "Extensions: ${installed[*]}"
else
    echo "No extensions found in $SRC_DIR"
fi
