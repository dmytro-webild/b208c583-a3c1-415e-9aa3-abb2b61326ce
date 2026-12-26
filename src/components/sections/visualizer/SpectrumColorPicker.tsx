import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Pipette, Plus, Shuffle } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  hexToHsl,
  hexToHsv,
  hexToRgb,
  hslToHex,
  hsvToHex,
  isValidHex,
  normalizeHex,
  rgbToHex,
  type Hsv,
} from "./epoxyTextures";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type InputMode = "hex" | "rgb" | "hsl";

type EyeDropperResult = { sRGBHex: string };
type EyeDropperInstance = { open: () => Promise<EyeDropperResult> };
type EyeDropperConstructor = new () => EyeDropperInstance;

function getEyeDropperConstructor(): EyeDropperConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as { EyeDropper?: EyeDropperConstructor };
  return typeof win.EyeDropper === "function" ? win.EyeDropper : null;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

type SpectrumColorPickerProps = {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  onSaveSwatch?: (hex: string) => void;
  isSaved?: boolean;
};

const SpectrumColorPicker = ({
  label,
  value,
  onChange,
  onSaveSwatch,
  isSaved = false,
}: SpectrumColorPickerProps) => {
  const normalized = normalizeHex(value);
  const padRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const lastEmittedRef = useRef<string>(normalized);

  const [hsv, setHsv] = useState<Hsv>(() => hexToHsv(normalized));
  const [draggingPad, setDraggingPad] = useState(false);
  const [draggingHue, setDraggingHue] = useState(false);
  const [mode, setMode] = useState<InputMode>("hex");
  const [hexDraft, setHexDraft] = useState<string>(normalized.toUpperCase());

  const supportsEyeDropper = getEyeDropperConstructor() !== null;

  useEffect(() => {
    setHexDraft(normalized.toUpperCase());
    if (normalized !== lastEmittedRef.current) {
      lastEmittedRef.current = normalized;
      setHsv((prev) => {
        const next = hexToHsv(normalized);
        // Preserve current hue when moving through neutral grey/black/white
        if (next.s === 0) {
          return { ...next, h: prev.h };
        }
        return next;
      });
    }
  }, [normalized]);

  const emitHsv = (next: Hsv) => {
    setHsv(next);
    const hex = hsvToHex(next);
    lastEmittedRef.current = hex;
    setHexDraft(hex.toUpperCase());
    onChange(hex);
  };

  const emitHex = (hex: string) => {
    const clean = normalizeHex(hex);
    lastEmittedRef.current = clean;
    setHexDraft(clean.toUpperCase());
    setHsv((prev) => {
      const next = hexToHsv(clean);
      return next.s === 0 ? { ...next, h: prev.h } : next;
    });
    onChange(clean);
  };

  const updatePadFromClient = (clientX: number, clientY: number) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const s = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    const v = clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
    emitHsv({ h: hsv.h, s, v });
  };

  const updateHueFromClient = (clientX: number) => {
    const el = hueRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const h = clamp(((clientX - rect.left) / rect.width) * 360, 0, 360);
    emitHsv({ h, s: hsv.s, v: hsv.v });
  };

  const handlePadPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingPad(true);
    updatePadFromClient(e.clientX, e.clientY);
  };

  const handlePadPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingPad) return;
    updatePadFromClient(e.clientX, e.clientY);
  };

  const handlePadPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingPad) setDraggingPad(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePadKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      emitHsv({ ...hsv, s: clamp(hsv.s + step, 0, 100) });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      emitHsv({ ...hsv, s: clamp(hsv.s - step, 0, 100) });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      emitHsv({ ...hsv, v: clamp(hsv.v + step, 0, 100) });
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      emitHsv({ ...hsv, v: clamp(hsv.v - step, 0, 100) });
    }
  };

  const handleHuePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingHue(true);
    updateHueFromClient(e.clientX);
  };

  const handleHuePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingHue) return;
    updateHueFromClient(e.clientX);
  };

  const handleHuePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingHue) setDraggingHue(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleHueKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 3;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      emitHsv({ ...hsv, h: (hsv.h + step) % 360 });
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      emitHsv({ ...hsv, h: (hsv.h - step + 360) % 360 });
    }
  };

  const handleEyeDropper = async () => {
    const Ctor = getEyeDropperConstructor();
    if (!Ctor) return;
    try {
      const result = await new Ctor().open();
      if (result?.sRGBHex) {
        emitHex(result.sRGBHex);
      }
    } catch {
      // User dismissed eyedropper
    }
  };

  const handleRandomColor = () => {
    const h = Math.floor(Math.random() * 360);
    const s = Math.round(25 + Math.random() * 70);
    const v = Math.round(20 + Math.random() * 75);
    emitHsv({ h, s, v });
  };

  const rgb = hexToRgb(normalized);
  const hsl = hexToHsl(normalized);
  const pureHueHex = hsvToHex({ h: hsv.h, s: 100, v: 100 });

  return (
    <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border bg-background/60 p-3">
      {/* 2D Saturation / Brightness pad */}
      <div
        ref={padRef}
        role="application"
        tabIndex={0}
        aria-label={`${label} saturation and brightness pad. Use arrow keys to fine-tune.`}
        onPointerDown={handlePadPointerDown}
        onPointerMove={handlePadPointerMove}
        onPointerUp={handlePadPointerUp}
        onPointerCancel={handlePadPointerUp}
        onKeyDown={handlePadKeyDown}
        className="relative h-36 w-full cursor-crosshair touch-none select-none overflow-hidden rounded-[var(--radius-card)] border border-white/15 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        style={{
          backgroundColor: pureHueHex,
          backgroundImage:
            "linear-gradient(to top, #000000, rgba(0,0,0,0)), linear-gradient(to right, #ffffff, rgba(255,255,255,0))",
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.65),0_2px_6px_rgba(0,0,0,0.45)]"
          style={{
            left: `${hsv.s}%`,
            top: `${100 - hsv.v}%`,
            backgroundColor: normalized,
          }}
        />
      </div>

      {/* Hue spectrum slider */}
      <div className="flex items-center gap-2.5">
        <span
          className="size-6 shrink-0 rounded-full border border-white/25 shadow-sm"
          style={{ backgroundColor: normalized }}
          aria-hidden="true"
        />
        <div
          ref={hueRef}
          role="slider"
          tabIndex={0}
          aria-label={`${label} hue`}
          aria-valuemin={0}
          aria-valuemax={360}
          aria-valuenow={Math.round(hsv.h)}
          onPointerDown={handleHuePointerDown}
          onPointerMove={handleHuePointerMove}
          onPointerUp={handleHuePointerUp}
          onPointerCancel={handleHuePointerUp}
          onKeyDown={handleHueKeyDown}
          className="relative h-3.5 flex-1 cursor-ew-resize touch-none select-none rounded-full border border-white/15 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          style={{
            background:
              "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.65)]"
            style={{
              left: `${(hsv.h / 360) * 100}%`,
              backgroundColor: pureHueHex,
            }}
          />
        </div>
      </div>

      {/* Exact color format inputs & utility actions */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" role="tablist" aria-label="Color value format">
            {(["hex", "rgb", "hsl"] as InputMode[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={mode === item}
                onClick={() => setMode(item)}
                className={cn(
                  "cursor-pointer rounded-full px-2 py-0.5 font-[family-name:var(--font-label)] text-[0.7rem] uppercase transition-colors",
                  mode === item
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {supportsEyeDropper && (
              <button
                type="button"
                onClick={handleEyeDropper}
                title="Pick a color from the screen"
                aria-label={`Sample ${label.toLowerCase()} from screen`}
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Pipette className="size-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={handleRandomColor}
              title="Try a random color"
              aria-label={`Randomize ${label.toLowerCase()}`}
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Shuffle className="size-3.5" aria-hidden="true" />
            </button>
            {onSaveSwatch && (
              <button
                type="button"
                onClick={() => onSaveSwatch(normalized)}
                disabled={isSaved}
                aria-label={`Save ${normalized.toUpperCase()} to custom palette`}
                className={cn(
                  "inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border px-2.5 font-[family-name:var(--font-label)] text-[0.7rem] uppercase transition-colors",
                  isSaved
                    ? "cursor-default border-border bg-card/50 text-muted-foreground"
                    : "border-border bg-card text-foreground hover:border-accent hover:text-accent"
                )}
              >
                <Plus className="size-3" aria-hidden="true" />
                {isSaved ? "Saved" : "Save"}
              </button>
            )}
          </div>
        </div>

        {mode === "hex" && (
          <label className="flex items-center justify-between gap-2 rounded-[var(--radius-card)] border border-input bg-card/60 px-2.5 py-1.5">
            <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground">
              Hex
            </span>
            <input
              type="text"
              value={hexDraft}
              onChange={(e) => {
                const next = e.target.value;
                setHexDraft(next);
                if (isValidHex(next)) {
                  emitHex(next);
                }
              }}
              onBlur={() => setHexDraft(normalized.toUpperCase())}
              maxLength={7}
              spellCheck={false}
              aria-label={`${label} hex value`}
              className="w-24 bg-transparent text-right font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground outline-none"
            />
          </label>
        )}

        {mode === "rgb" && (
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { key: "r", label: "R", max: 255, val: rgb.r },
                { key: "g", label: "G", max: 255, val: rgb.g },
                { key: "b", label: "B", max: 255, val: rgb.b },
              ] as const
            ).map((ch) => (
              <label
                key={ch.key}
                className="flex flex-col gap-0.5 rounded-[var(--radius-card)] border border-input bg-card/60 px-2 py-1"
              >
                <span className="font-[family-name:var(--font-label)] text-[0.65rem] uppercase text-muted-foreground">
                  {ch.label}
                </span>
                <input
                  type="number"
                  min={0}
                  max={ch.max}
                  value={ch.val}
                  onChange={(e) => {
                    const num = clamp(Number(e.target.value) || 0, 0, 255);
                    emitHex(rgbToHex({ ...rgb, [ch.key]: num }));
                  }}
                  aria-label={`${label} ${ch.label} value`}
                  className="w-full bg-transparent font-[family-name:var(--font-label)] text-[length:var(--text-label)] tabular-nums text-foreground outline-none"
                />
              </label>
            ))}
          </div>
        )}

        {mode === "hsl" && (
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { key: "h", label: "H°", max: 360, val: hsl.h },
                { key: "s", label: "S%", max: 100, val: hsl.s },
                { key: "l", label: "L%", max: 100, val: hsl.l },
              ] as const
            ).map((ch) => (
              <label
                key={ch.key}
                className="flex flex-col gap-0.5 rounded-[var(--radius-card)] border border-input bg-card/60 px-2 py-1"
              >
                <span className="font-[family-name:var(--font-label)] text-[0.65rem] uppercase text-muted-foreground">
                  {ch.label}
                </span>
                <input
                  type="number"
                  min={0}
                  max={ch.max}
                  value={ch.val}
                  onChange={(e) => {
                    const num = clamp(Number(e.target.value) || 0, 0, ch.max);
                    emitHex(hslToHex({ ...hsl, [ch.key]: num }));
                  }}
                  aria-label={`${label} ${ch.label} value`}
                  className="w-full bg-transparent font-[family-name:var(--font-label)] text-[length:var(--text-label)] tabular-nums text-foreground outline-none"
                />
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SpectrumColorPicker;
