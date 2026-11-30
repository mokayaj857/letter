import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Delete,
} from "lucide-react";
import { CrosswordPuzzle, CrosswordClue } from "@/games/types";
import { playPop, playSuccess, playError } from "@/lib/audio";
import { triggerConfetti } from "@/lib/confetti";
import { useUserStore } from "@/lib/userStore";
import { toast } from "sonner";
import { HINT_COST } from "@/lib/hints";
import { HintButton } from "@/components/games/HintButton";

interface Props {
  puzzle: CrosswordPuzzle;
  onComplete: (xp: number, coins: number) => void;
  onClose: () => void;
}

const cellKey = (r: number, c: number) => `${r}-${c}`;

function clueCells(clue: CrosswordClue) {
  const across = clue.direction === "across";
  return Array.from({ length: clue.answer.length }, (_, i) => ({
    r: across ? clue.row : clue.row + i,
    c: across ? clue.col + i : clue.col,
    letter: clue.answer[i] || "",
  }));
}

function sameClue(a: CrosswordClue, b: CrosswordClue) {
  return a.number === b.number && a.direction === b.direction;
}

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

export const CrosswordPlayer: React.FC<Props> = ({ puzzle, onComplete }) => {
  const { settings, spendCoins, user } = useUserStore();

  const allClues = useMemo(
    () => [...puzzle.acrossClues, ...puzzle.downClues],
    [puzzle.acrossClues, puzzle.downClues],
  );

  const defaultClue: CrosswordClue =
    puzzle.acrossClues[0] ||
    puzzle.downClues[0] || {
      number: 1,
      clue: "",
      answer: "",
      row: 0,
      col: 0,
      direction: "across",
    };

  const [userLetters, setUserLetters] = useState<Record<string, string>>({});
  const [activeClue, setActiveClue] = useState<CrosswordClue>(defaultClue);
  const [activeCell, setActiveCell] = useState(() => {
    const first = clueCells(defaultClue)[0];
    return first ? cellKey(first.r, first.c) : "0-0";
  });
  const [isSolved, setIsSolved] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  const gridContainerRef = useRef<HTMLDivElement | null>(null);
  const activeClueRef = useRef(activeClue);
  const activeCellRef = useRef(activeCell);
  const userLettersRef = useRef(userLetters);

  activeClueRef.current = activeClue;
  activeCellRef.current = activeCell;
  userLettersRef.current = userLetters;

  // Build lookup of cells that belong to the puzzle
  const validCells = useMemo(() => {
    const cells: Record<string, { answer: string; number?: number }> = {};
    allClues.forEach((clue) => {
      clueCells(clue).forEach(({ r, c, letter }, i) => {
        const key = cellKey(r, c);
        if (!cells[key]) cells[key] = { answer: letter };
        if (i === 0) cells[key].number = clue.number;
      });
    });
    return cells;
  }, [allClues]);

  // Compute tight grid bounds to trim unused margins
  const bounds = useMemo(() => {
    const keys = Object.keys(validCells);
    if (keys.length === 0) {
      return { minR: 0, maxR: puzzle.rows - 1, minC: 0, maxC: puzzle.cols - 1 };
    }
    let minR = puzzle.rows;
    let minC = puzzle.cols;
    let maxR = 0;
    let maxC = 0;
    keys.forEach((key) => {
      const [rs, cs] = key.split("-");
      const r = Number(rs);
      const c = Number(cs);
      minR = Math.min(minR, r);
      minC = Math.min(minC, c);
      maxR = Math.max(maxR, r);
      maxC = Math.max(maxC, c);
    });
    return { minR, maxR, minC, maxC };
  }, [validCells, puzzle.rows, puzzle.cols]);

  const visibleRows = bounds.maxR - bounds.minR + 1;
  const visibleCols = bounds.maxC - bounds.minC + 1;

  const activePath = useMemo(() => clueCells(activeClue), [activeClue]);
  const activeKeys = useMemo(
    () => new Set(activePath.map(({ r, c }) => cellKey(r, c))),
    [activePath],
  );

  const isClueFilled = useCallback(
    (clue: CrosswordClue, letters = userLetters) =>
      clueCells(clue).every(({ r, c, letter }) => letters[cellKey(r, c)] === letter),
    [userLetters],
  );

  const solvedCount = useMemo(
    () => allClues.filter((clue) => isClueFilled(clue)).length,
    [allClues, isClueFilled],
  );

  const checkSolved = useCallback(
    (letters: Record<string, string>) =>
      Object.keys(validCells).every((key) => letters[key] === validCells[key]?.answer),
    [validCells],
  );

  const finishIfSolved = useCallback(
    (letters: Record<string, string>) => {
      if (!checkSolved(letters)) return;
      setIsSolved(true);
      playSuccess(settings.soundEnabled);
      triggerConfetti();
      setTimeout(() => onComplete(120, 35), 700);
    },
    [checkSolved, onComplete, settings.soundEnabled],
  );

  const cluesAtCell = useCallback(
    (r: number, c: number) =>
      allClues.filter((clue) =>
        clueCells(clue).some((cell) => cell.r === r && cell.c === c),
      ),
    [allClues],
  );

  const scrollToCell = useCallback((key: string) => {
    const el = document.getElementById(`cw-cell-${key}`);
    if (el && gridContainerRef.current) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, []);

  const selectClue = useCallback(
    (clue: CrosswordClue, preferKey?: string) => {
      setActiveClue(clue);
      const letters = userLettersRef.current;
      const path = clueCells(clue);
      const empty = path.find(({ r, c }) => !letters[cellKey(r, c)]);
      const target =
        preferKey && path.some(({ r, c }) => cellKey(r, c) === preferKey)
          ? preferKey
          : empty
            ? cellKey(empty.r, empty.c)
            : path[0]
              ? cellKey(path[0].r, path[0].c)
              : activeCellRef.current;
      setActiveCell(target);
      scrollToCell(target);
    },
    [scrollToCell],
  );

  const stepClue = useCallback(
    (dir: 1 | -1) => {
      const idx = allClues.findIndex((clue) => sameClue(clue, activeClueRef.current));
      const next = allClues[(idx + dir + allClues.length) % allClues.length];
      if (next) selectClue(next);
    },
    [allClues, selectClue],
  );

  const handleCellTap = useCallback(
    (r: number, c: number) => {
      const key = cellKey(r, c);
      const matches = cluesAtCell(r, c);
      if (!matches.length) return;
      const current = activeClueRef.current;
      const inCurrent = clueCells(current).some((cell) => cell.r === r && cell.c === c);

      // If tapping the already focused cell at an intersection, toggle direction
      if (inCurrent && matches.length > 1) {
        const other = matches.find((clue) => clue.direction !== current.direction);
        if (other) {
          selectClue(other, key);
          return;
        }
      }
      const keepDir = matches.find((clue) => clue.direction === current.direction);
      const targetClue = keepDir || matches[0];
      if (targetClue) selectClue(targetClue, key);
    },
    [cluesAtCell, selectClue],
  );

  const moveAlongWord = useCallback(
    (fromKey: string, dir: 1 | -1, clue = activeClueRef.current) => {
      const path = clueCells(clue);
      const idx = path.findIndex(({ r, c }) => cellKey(r, c) === fromKey);
      const next = path[idx + dir];
      if (next) {
        const nextKey = cellKey(next.r, next.c);
        setActiveCell(nextKey);
        scrollToCell(nextKey);
      }
    },
    [scrollToCell],
  );

  const goToNextOpenClue = useCallback(
    (letters: Record<string, string>) => {
      const current = activeClueRef.current;
      const nextOpen =
        allClues.find((clue) => !sameClue(clue, current) && !isClueFilled(clue, letters)) ||
        allClues.find((clue) => !isClueFilled(clue, letters));
      if (nextOpen && !sameClue(nextOpen, current)) {
        selectClue(nextOpen);
      }
    },
    [allClues, isClueFilled, selectClue],
  );

  const typeLetter = useCallback(
    (raw: string) => {
      if (isSolved) return;
      const letter = raw.replace(/[^a-z]/gi, "").slice(-1).toUpperCase();
      if (!letter) return;
      const key = activeCellRef.current;
      const clue = activeClueRef.current;
      const letters = { ...userLettersRef.current, [key]: letter };
      setUserLetters(letters);
      playPop(settings.soundEnabled);

      const justFinished = !isClueFilled(clue, userLettersRef.current) && isClueFilled(clue, letters);
      if (justFinished && !checkSolved(letters)) {
        playSuccess(settings.soundEnabled);
        goToNextOpenClue(letters);
      } else {
        moveAlongWord(key, 1, clue);
      }
      finishIfSolved(letters);
    },
    [checkSolved, finishIfSolved, goToNextOpenClue, isClueFilled, isSolved, moveAlongWord, settings.soundEnabled],
  );

  const deleteLetter = useCallback(() => {
    if (isSolved) return;
    const key = activeCellRef.current;
    const letters = { ...userLettersRef.current };
    if (letters[key]) {
      delete letters[key];
      setUserLetters(letters);
      playPop(settings.soundEnabled);
    } else {
      moveAlongWord(key, -1);
    }
  }, [isSolved, moveAlongWord, settings.soundEnabled]);

  const handleHint = () => {
    if (isSolved) return;
    const clue = activeClueRef.current;
    let hintKey: string | null = null;
    let hintChar = "";

    clueCells(clue).forEach(({ r, c, letter }) => {
      if (hintKey || !letter) return;
      const key = cellKey(r, c);
      if (userLettersRef.current[key] !== letter) {
        hintKey = key;
        hintChar = letter;
      }
    });

    if (!hintKey || !hintChar) {
      toast.message("This clue is filled. Stepping to next.");
      goToNextOpenClue(userLettersRef.current);
      return;
    }
    if (user.coins < HINT_COST) {
      playError(settings.soundEnabled);
      toast.error(`Need ${HINT_COST} coins for a hint.`);
      return;
    }
    if (!spendCoins(HINT_COST)) {
      toast.error("Not enough coins for a hint.");
      return;
    }

    const nextLetters = { ...userLettersRef.current, [hintKey]: hintChar };
    setUserLetters(nextLetters);
    setHintsUsed((h) => h + 1);
    playPop(settings.soundEnabled);
    setActiveCell(hintKey);
    scrollToCell(hintKey);

    if (isClueFilled(clue, nextLetters) && !checkSolved(nextLetters)) {
      goToNextOpenClue(nextLetters);
    }
    finishIfSolved(nextLetters);
  };

  // Keyboard shortcut listener for desktop/hardware keyboards
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSolved) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        typeLetter(e.key);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        deleteLetter();
      } else if (e.key === "Tab" || e.key === "Enter") {
        e.preventDefault();
        stepClue(e.shiftKey ? -1 : 1);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        moveAlongWord(activeCellRef.current, 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        moveAlongWord(activeCellRef.current, -1);
      } else if (e.key === " ") {
        e.preventDefault();
        const [rs, cs] = activeCellRef.current.split("-");
        handleCellTap(Number(rs), Number(cs));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [deleteLetter, handleCellTap, isSolved, moveAlongWord, stepClue, typeLetter]);

  const isAcross = activeClue.direction === "across";
  const cleanTitle = puzzle.title.replace(/: Crossword.*$/i, "").replace(/: Puzzle.*$/i, "");

  return (
    <div className="flex h-full min-h-0 flex-col select-none relative">
      {/* 1. BRIEF MINIMAL HEADER: Clean Title, Solved count, and Hint button */}
      <div className="flex shrink-0 items-center justify-between gap-2 pb-1.5 pr-8">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="font-display text-sm sm:text-base font-black text-primary-deep truncate leading-none">
            {cleanTitle}
          </h2>
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-black text-muted-foreground whitespace-nowrap">
            {solvedCount}/{allClues.length}
          </span>
        </div>
        <HintButton onClick={handleHint} used={hintsUsed} disabled={isSolved} />
      </div>

      {/* 2. COMPACT CLUE BAR: Minimal height, Prev/Next arrows, direct touch target */}
      <div className="shrink-0 flex items-center gap-1.5 rounded-xl bg-primary/10 border border-primary/20 p-1.5 sm:p-2 mb-1.5 shadow-2xs">
        <button
          type="button"
          onClick={() => stepClue(-1)}
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-card border border-border text-foreground hover:bg-muted active:scale-90 transition-all shadow-2xs"
          aria-label="Previous clue"
        >
          <ChevronLeft className="size-4.5" />
        </button>

        <div
          className="min-w-0 flex-1 cursor-pointer"
          onClick={() => {
            const [rs, cs] = activeCellRef.current.split("-");
            handleCellTap(Number(rs), Number(cs));
          }}
          title="Click to switch Across/Down"
        >
          <div className="flex items-center gap-1.5">
            <span className="font-display text-xs font-black text-primary">
              #{activeClue.number}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-sun px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-sun-foreground">
              {isAcross ? <ArrowRight className="size-2.5" /> : <ArrowDown className="size-2.5" />}
              {isAcross ? "Across" : "Down"}
            </span>
            <span className="text-[10px] font-bold text-muted-foreground">
              ({activeClue.answer.length})
            </span>
            {isClueFilled(activeClue) && (
              <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400">
                ✓
              </span>
            )}
          </div>
          <p className="font-sans text-xs sm:text-sm font-semibold leading-tight text-foreground truncate sm:line-clamp-2 mt-0.5">
            {activeClue.clue}
          </p>
        </div>

        <button
          type="button"
          onClick={() => stepClue(1)}
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-card border border-border text-foreground hover:bg-muted active:scale-90 transition-all shadow-2xs"
          aria-label="Next clue"
        >
          <ChevronRight className="size-4.5" />
        </button>
      </div>

      {/* 3. MAXIMIZED CROSSWORD GRID: Expands to fill all remaining play area */}
      <div
        ref={gridContainerRef}
        className="flex-1 min-h-0 w-full overflow-auto rounded-2xl bg-secondary/35 border border-border/40 p-2 flex items-center justify-center overscroll-contain"
      >
        <div
          className="m-auto"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${visibleCols}, minmax(0, 1fr))`,
            gap: 2,
            width: "100%",
            maxWidth: `min(100%, ${visibleCols * 48}px)`,
            maxHeight: "100%",
          }}
        >
          {Array.from({ length: visibleRows }).map((_, vr) =>
            Array.from({ length: visibleCols }).map((_, vc) => {
              const r = bounds.minR + vr;
              const c = bounds.minC + vc;
              const key = cellKey(r, c);
              const cellInfo = validCells[key];

              if (!cellInfo) {
                return (
                  <div
                    key={key}
                    className="aspect-square rounded-xs bg-transparent"
                  />
                );
              }

              const currentVal = userLetters[key] || "";
              const inWord = activeKeys.has(key);
              const isHere = activeCell === key;
              const isCorrect = currentVal === cellInfo.answer;

              return (
                <button
                  key={key}
                  id={`cw-cell-${key}`}
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    handleCellTap(r, c);
                  }}
                  className={`relative flex aspect-square items-center justify-center rounded-md sm:rounded-lg border font-display text-base sm:text-lg font-black uppercase transition-colors select-none ${
                    isHere
                      ? "border-sun-foreground bg-sun text-sun-foreground ring-2 ring-primary ring-offset-1 z-20 shadow-xs"
                      : inWord
                        ? "border-primary/50 bg-primary/20 text-primary-deep z-10"
                        : currentVal && isCorrect
                          ? "border-emerald-400/60 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                          : "border-border/80 bg-card text-foreground hover:bg-muted"
                  }`}
                  aria-label={`Square ${cellInfo.number ?? ""}`}
                >
                  {cellInfo.number ? (
                    <span className="pointer-events-none absolute left-0.5 top-0.5 z-[1] text-[8px] sm:text-[9px] font-mono font-bold leading-none text-muted-foreground/80">
                      {cellInfo.number}
                    </span>
                  ) : null}
                  <span className="mt-0.5">{currentVal}</span>
                </button>
              );
            }),
          )}
        </div>
      </div>

      {/* 4. COMPACT TOUCH KEYPAD: Clean, tactile 3-row layout */}
      <div className="shrink-0 mt-2 space-y-1">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center gap-1 touch-manipulation">
            {rowIdx === 2 && (
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  stepClue(1);
                }}
                className="flex-[1.4] h-9 sm:h-10 rounded-lg sm:rounded-xl border border-b-2 border-border bg-primary-soft text-primary-deep font-display font-black text-[11px] sm:text-xs flex items-center justify-center hover:bg-primary/20 active:translate-y-0.5 shadow-2xs"
                title="Next Clue"
              >
                Next ➔
              </button>
            )}

            {row.map((letter) => (
              <button
                key={letter}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  typeLetter(letter);
                }}
                className="flex-1 max-w-[38px] sm:max-w-[44px] h-9 sm:h-10 rounded-lg sm:rounded-xl border border-b-2 border-border bg-card text-foreground font-display font-bold text-xs sm:text-sm flex items-center justify-center hover:bg-muted active:translate-y-0.5 shadow-2xs active:bg-sun active:text-sun-foreground transition-all"
              >
                {letter}
              </button>
            ))}

            {rowIdx === 2 && (
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  deleteLetter();
                }}
                className="flex-[1.3] h-9 sm:h-10 rounded-lg sm:rounded-xl border border-b-2 border-border bg-muted text-foreground flex items-center justify-center hover:bg-muted/80 active:translate-y-0.5 shadow-2xs"
                title="Delete letter"
              >
                <Delete className="size-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
