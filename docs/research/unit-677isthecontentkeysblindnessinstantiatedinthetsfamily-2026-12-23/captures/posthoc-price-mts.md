=== unit-677 POST-HOC: pricing the .mts instrument class ===
compilerOptions copied from docs/research/tsconfig.harness.json at run time (11 keys), NOT retyped and NOT relaxed.
that config's own include, for contrast: ["*/*.test.ts"]

FLOOR — .mts files under docs/research/ admitted by the throwaway glob: 63
        (P4's outside-captures .mts count was 63; a glob matching fewer would price a different program)

tsc exit 2 · total `error TS` lines: 2

by code:
      1 × TS2352
      1 × TS7006

files carrying at least one error: 2 of 63

top 15 files by error count:
      1 × docs/research/unit-465adopt-2026-11-07/drive-registry.mts
      1 × docs/research/unit-467importroute-2026-11-16/arm-importroute-a.mts

throwaway config removed in finally: true
