#!/bin/bash
# Kompatibilitäts-Wrapper: delegiert direkt an das neue Python-Skript vlog_recorder.py
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec python3 "$SCRIPT_DIR/vlog_recorder.py" "$@"
