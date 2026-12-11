#!/bin/bash
# Uruchamiany przez Claude Code przed każdym poleceniem w terminalu.
# Dostaje na wejściu opis polecenia w formacie JSON i odpowiada decyzją.

polecenie=$(jq -r '.tool_input.command // empty')

decyzja() {
  jq -n --arg d "$1" --arg p "$2" \
    '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: $d, permissionDecisionReason: $p}}'
  exit 0
}

case "$polecenie" in
  *--accept-data-loss*)
    decyzja deny "Zablokowane: --accept-data-loss kasuje kolumny razem z danymi. Zmiany schematu, które usuwają dane, robi człowiek. Opisz, co chcesz zmienić, zamiast uruchamiać to polecenie."
    ;;
  *"git push"*)
    case "$polecenie" in
      *main*|*stage*)
        decyzja ask "To polecenie wypycha zmiany na gałąź, z której idzie wdrożenie. Potwierdź, że tego chcesz."
        ;;
    esac
    ;;
esac

exit 0
