#!/bin/bash
set -e

SKILL_NAME="asvs-security-scan"
INSTALL_DIR="$HOME/.claude/skills/$SKILL_NAME"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Installing $SKILL_NAME skill for Claude Code..."

mkdir -p "$INSTALL_DIR"
cp "$SCRIPT_DIR/$SKILL_NAME/SKILL.md" "$INSTALL_DIR/SKILL.md"

echo "✓ Installed to $INSTALL_DIR"
echo "Restart Claude Code and use /asvs-security-scan to get started."
