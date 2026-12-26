import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Download,
  Move,
  Palette,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import SpectrumColorPicker from "./SpectrumColorPicker";
import {
  ACCENT_SWATCHES,
  BASE_SWATCHES,
  FINISH_OPTIONS,
  FLOOR_SHAPE_PRESETS,
  SAMPLE_SPACES,
  VISION_PRESETS,
  findColorName,
  formatFloorDesignSummary,
  hexLuminance,
  isValidHex,
  normalizeHex,
  parseFloorVision,
  polygonClipPath,
  renderEpoxyTexture,
  type FinishId,
  type FloorQuad,
  type Point,
  type VisionPreset,
} from "./epoxyTextures";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ColorChannel = "base" | "accent" | "blend";

type FloorVisualizerProps = {
  label?: string;
  title?: string;
  description?: string;
  onUseForQuote?: (summary: string) => void;
  ariaLabel?: string;
  className?: string;
};

const CANVAS_W = 800;
const CANVAS_H = 500;
const wipe = [0.65, 0, 0.35, 1] as const;

type ColorPickerRowProps = {
  label: string;
  value: string;
  swatches: { name: string; hex: string }[];
  customSwatches: string[];
  isOpen: boolean;
  onToggleOpen: () => void;
  onChange: (hex: string) => void;
  onSaveSwatch: (hex: string) => void;
  onRemoveSwatch: (hex: string) => void;
};

const ColorPickerRow = ({
  label,
  value,
  swatches,
  customSwatches,
  isOpen,
  onToggleOpen,
  onChange,
  onSaveSwatch,
  onRemoveSwatch,
}: ColorPickerRowProps) => {
  const [draft, setDraft] = useState(value.toUpperCase());
  const normalized = normalizeHex(value);
  const isSaved = customSwatches.some((hex) => hex.toLowerCase() === normalized);

  useEffect(() => {
    setDraft(value.toUpperCase());
  }, [value]);

  const handleTextChange = (next: string) => {
    setDraft(next);
    if (isValidHex(next)) {
      onChange(normalizeHex(next));
    }
  };

  const handleBlur = () => {
    setDraft(value.toUpperCase());
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleOpen}
            aria-expanded={isOpen}
            aria-label={`${isOpen ? "Close" : "Open"} full spectrum color picker for ${label.toLowerCase()}`}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-0.5 font-[family-name:var(--font-label)] text-[0.7rem] uppercase transition-colors",
              isOpen
                ? "border-accent bg-accent/15 text-foreground"
                : "border-input bg-background/50 text-foreground hover:border-accent"
            )}
          >
            <span
              className="flex size-4 shrink-0 items-center justify-center rounded-full p-[1.5px]"
              style={{
                background:
                  "conic-gradient(from 0deg, #ff3b30, #ffcc00, #34c759, #00c7be, #007aff, #af52de, #ff2d55, #ff3b30)",
              }}
              aria-hidden="true"
            >
              <span
                className="size-full rounded-full border border-black/30"
                style={{ backgroundColor: normalized }}
              />
            </span>
            <span>{isOpen ? "Done" : "Any Color"}</span>
          </button>
          <input
            type="text"
            value={draft}
            onChange={(e) => handleTextChange(e.target.value)}
            onBlur={handleBlur}
            maxLength={7}
            spellCheck={false}
            aria-label={`${label} hex code`}
            className="w-[4.75rem] border-b border-input bg-transparent py-0.5 text-right font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      {isOpen && (
        <SpectrumColorPicker
          label={label}
          value={normalized}
          onChange={onChange}
          onSaveSwatch={onSaveSwatch}
          isSaved={isSaved}
        />
      )}

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`${label} presets`}>
        {swatches.map((swatch) => {
          const active = swatch.hex.toLowerCase() === normalized;
          return (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => onChange(swatch.hex)}
              title={swatch.name}
              aria-label={`${swatch.name} (${swatch.hex})`}
              aria-pressed={active}
              className={cn(
                "size-6 cursor-pointer rounded-full border transition-transform hover:scale-110 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                active
                  ? "scale-110 border-accent ring-2 ring-accent ring-offset-2 ring-offset-card"
                  : "border-white/20"
              )}
              style={{ backgroundColor: swatch.hex }}
            />
          );
        })}
        <button
          type="button"
          onClick={onToggleOpen}
          title="Pick any custom color"
          aria-label={`Choose any custom color for ${label.toLowerCase()}`}
          className={cn(
            "flex size-6 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-110 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
            isOpen ? "scale-110 border-accent ring-2 ring-accent ring-offset-2 ring-offset-card" : "border-white/30"
          )}
          style={{
            background:
              "conic-gradient(from 0deg, #ff3b30, #ffcc00, #34c759, #00c7be, #007aff, #af52de, #ff2d55, #ff3b30)",
          }}
        >
          <span className="size-2.5 rounded-full border border-black/30" style={{ backgroundColor: normalized }} aria-hidden="true" />
        </button>
      </div>

      {customSwatches.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`Saved custom colors for ${label.toLowerCase()}`}>
          <span className="mr-0.5 font-[family-name:var(--font-label)] text-[0.65rem] uppercase text-muted-foreground">
            Saved:
          </span>
          {customSwatches.map((hex) => {
            const active = hex.toLowerCase() === normalized;
            return (
              <div key={hex} className="group/swatch relative">
                <button
                  type="button"
                  onClick={() => onChange(hex)}
                  title={hex.toUpperCase()}
                  aria-label={`Use saved color ${hex.toUpperCase()}`}
                  aria-pressed={active}
                  className={cn(
                    "size-5 cursor-pointer rounded-full border transition-transform hover:scale-110 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-card",
                    active ? "scale-110 border-accent ring-2 ring-accent" : "border-white/25"
                  )}
                  style={{ backgroundColor: hex }}
                />
                <button
                  type="button"
                  onClick={() => onRemoveSwatch(hex)}
                  aria-label={`Remove saved color ${hex.toUpperCase()}`}
                  className="absolute -right-1 -top-1 flex size-3.5 cursor-pointer items-center justify-center rounded-full border border-border bg-deep text-foreground opacity-0 transition-opacity hover:border-accent hover:text-accent group-hover/swatch:opacity-100 focus-visible:opacity-100"
                >
                  <X className="size-2" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const FloorVisualizer = ({
  label = "Interactive Preview",
  title = "Visualize Your Floor",
  description = "Upload a photo of your space, enter your color preferences, or describe the look you have in mind to see how your visions can come to life.",
  onUseForQuote,
  ariaLabel,
  className,
}: FloorVisualizerProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const textureCanvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  const [sampleId, setSampleId] = useState<string>(SAMPLE_SPACES[0].id);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>("");
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const [finish, setFinish] = useState<FinishId>("metallic");
  const [baseColor, setBaseColor] = useState<string>("#2f3540");
  const [accentColor, setAccentColor] = useState<string>("#c7cdd6");
  const [blendColor, setBlendColor] = useState<string>("#14161a");
  const [activePicker, setActivePicker] = useState<ColorChannel | null>("base");
  const [customSwatches, setCustomSwatches] = useState<string[]>([]);
  const [intensity, setIntensity] = useState<number>(82);
  const [gloss, setGloss] = useState<number>(78);
  const [coverage, setCoverage] = useState<number>(62);
  const [seed, setSeed] = useState<number>(4207);

  const [visionText, setVisionText] = useState<string>("");
  const [visionFeedback, setVisionFeedback] = useState<string>("");

  const [quad, setQuad] = useState<FloorQuad>(SAMPLE_SPACES[0].quad);
  const [splitPercent, setSplitPercent] = useState<number>(28);
  const [editFloorMode, setEditFloorMode] = useState<boolean>(false);
  const [draggingCorner, setDraggingCorner] = useState<number | null>(null);
  const [draggingSplit, setDraggingSplit] = useState<boolean>(false);

  const [actionStatus, setActionStatus] = useState<string>("");

  const handleTogglePicker = (channel: ColorChannel) => {
    setActivePicker((prev) => (prev === channel ? null : channel));
  };

  const handleSaveSwatch = (hex: string) => {
    const norm = normalizeHex(hex);
    setCustomSwatches((prev) =>
      prev.some((item) => item.toLowerCase() === norm) ? prev : [...prev, norm].slice(-12)
    );
  };

  const handleRemoveSwatch = (hex: string) => {
    const norm = normalizeHex(hex);
    setCustomSwatches((prev) => prev.filter((item) => item.toLowerCase() !== norm));
  };

  const activeSample = useMemo(
    () => SAMPLE_SPACES.find((s) => s.id === sampleId) ?? SAMPLE_SPACES[0],
    [sampleId]
  );

  const imageSrc = uploadedUrl ?? activeSample.imageSrc;
  const imageAlt = uploadedUrl
    ? `Uploaded photo of ${uploadedName || "your space"} with live epoxy floor preview`
    : activeSample.imageAlt;
  const spaceLabel = uploadedUrl ? `Uploaded photo (${uploadedName || "custom space"})` : activeSample.label;

  useEffect(() => {
    return () => {
      if (uploadedUrl) {
        URL.revokeObjectURL(uploadedUrl);
      }
    };
  }, [uploadedUrl]);

  useEffect(() => {
    const canvas = textureCanvasRef.current;
    if (!canvas) return;
    const frameId = window.requestAnimationFrame(() => {
      renderEpoxyTexture(canvas, {
        finish,
        baseColor,
        accentColor,
        blendColor,
        coverage,
        seed,
      });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [finish, baseColor, accentColor, blendColor, coverage, seed]);

  const baseLum = hexLuminance(baseColor);
  const shadowOpacity = baseLum > 0.65 ? 0.24 : baseLum > 0.35 ? 0.38 : 0.48;
  const sheenOpacity = 0.08 + (gloss / 100) * 0.46;
  const clipPoly = useMemo(() => polygonClipPath(quad), [quad]);

  const loadFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setActionStatus("Please choose an image file (JPG, PNG, or WebP).");
      return;
    }
    const url = URL.createObjectURL(file);
    setUploadedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setUploadedName(file.name);
    setQuad(FLOOR_SHAPE_PRESETS[0].quad);
    setEditFloorMode(true);
    setActionStatus("Photo loaded. Drag the four corner handles to match your floor area.");
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  };

  const handleSelectSample = (id: string) => {
    const sample = SAMPLE_SPACES.find((s) => s.id === id);
    if (!sample) return;
    if (uploadedUrl) {
      URL.revokeObjectURL(uploadedUrl);
      setUploadedUrl(null);
      setUploadedName("");
    }
    setSampleId(sample.id);
    setQuad(sample.quad);
    setEditFloorMode(false);
    setActionStatus("");
  };

  const handleApplyVision = (overrideText?: string) => {
    const input = (overrideText ?? visionText).trim();
    if (!input) {
      setVisionFeedback("Type a color or finish idea first, such as dark charcoal with silver swirls.");
      return;
    }
    const parsed = parseFloorVision(input);
    if (parsed.baseColor) setBaseColor(parsed.baseColor);
    if (parsed.accentColor) setAccentColor(parsed.accentColor);
    if (parsed.blendColor) setBlendColor(parsed.blendColor);
    if (parsed.finish) setFinish(parsed.finish);
    if (typeof parsed.gloss === "number") setGloss(parsed.gloss);
    if (typeof parsed.coverage === "number") setCoverage(parsed.coverage);
    if (typeof parsed.intensity === "number") setIntensity(parsed.intensity);
    setSeed((s) => s + 13);

    if (parsed.matchedTerms && parsed.matchedTerms.length > 0) {
      const unique = Array.from(new Set(parsed.matchedTerms));
      setVisionFeedback(`Updated preview with: ${unique.join(", ")}.`);
    } else {
      setVisionFeedback("Saved your vision notes. Use the color swatches below to dial in the exact shade.");
    }
  };

  const handleVisionKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleApplyVision();
    }
  };

  const handlePresetClick = (preset: VisionPreset) => {
    setVisionText(preset.prompt);
    setFinish(preset.finish);
    setBaseColor(preset.baseColor);
    setAccentColor(preset.accentColor);
    setBlendColor(preset.blendColor);
    setIntensity(preset.intensity);
    setGloss(preset.gloss);
    setCoverage(preset.coverage);
    setSeed((s) => s + 19);
    setVisionFeedback(`Previewing "${preset.label}".`);
  };

  const getNormalizedPoint = (clientX: number, clientY: number): Point | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
    };
  };

  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (editFloorMode || draggingCorner !== null) return;
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    if (!pt) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingSplit(true);
    setSplitPercent(Math.round(pt.x * 100));
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingCorner !== null) {
      const pt = getNormalizedPoint(e.clientX, e.clientY);
      if (!pt) return;
      setQuad((prev) => {
        const next: FloorQuad = [prev[0], prev[1], prev[2], prev[3]];
        next[draggingCorner] = pt;
        return next;
      });
      return;
    }
    if (draggingSplit) {
      const pt = getNormalizedPoint(e.clientX, e.clientY);
      if (!pt) return;
      setSplitPercent(Math.round(pt.x * 100));
    }
  };

  const handleStagePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingCorner !== null) {
      setDraggingCorner(null);
    }
    if (draggingSplit) {
      setDraggingSplit(false);
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleCornerPointerDown = (index: number, e: ReactPointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    stageRef.current?.setPointerCapture(e.pointerId);
    setDraggingCorner(index);
  };

  const handleDownloadPreview = () => {
    const imgEl = photoRef.current;
    const texCanvas = textureCanvasRef.current;
    if (!imgEl || !texCanvas) return;

    if (!uploadedUrl) {
      setActionStatus("Upload a photo of your own space to download a PNG preview, or send these colors with your quote below.");
      return;
    }

    try {
      const exportCanvas = document.createElement("canvas");
      const outW = 1280;
      const outH = 800;
      exportCanvas.width = outW;
      exportCanvas.height = outH;
      const ctx = exportCanvas.getContext("2d");
      if (!ctx) return;

      // Draw photo cover-fit
      const iw = imgEl.naturalWidth || outW;
      const ih = imgEl.naturalHeight || outH;
      const scale = Math.max(outW / iw, outH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (outW - dw) / 2;
      const dy = (outH - dh) / 2;

      ctx.drawImage(imgEl, dx, dy, dw, dh);

      // Clip to floor quad
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(quad[0].x * outW, quad[0].y * outH);
      ctx.lineTo(quad[1].x * outW, quad[1].y * outH);
      ctx.lineTo(quad[2].x * outW, quad[2].y * outH);
      ctx.lineTo(quad[3].x * outW, quad[3].y * outH);
      ctx.closePath();
      ctx.clip();

      // Draw texture
      ctx.globalAlpha = intensity / 100;
      ctx.drawImage(texCanvas, 0, 0, outW, outH);

      // Shadow blend from original photo
      ctx.globalAlpha = shadowOpacity;
      ctx.globalCompositeOperation = baseLum > 0.5 ? "multiply" : "soft-light";
      ctx.drawImage(imgEl, dx, dy, dw, dh);

      // Gloss sheen
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = sheenOpacity;
      const glossGrad = ctx.createLinearGradient(0, outH * 0.45, outW * 0.85, outH);
      glossGrad.addColorStop(0, "rgba(255,255,255,0.8)");
      glossGrad.addColorStop(0.32, "rgba(255,255,255,0.08)");
      glossGrad.addColorStop(0.65, "rgba(255,255,255,0.45)");
      glossGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glossGrad;
      ctx.fillRect(0, 0, outW, outH);

      ctx.restore();

      // Legend bar
      const barH = 54;
      ctx.fillStyle = "rgba(14, 8, 18, 0.88)";
      ctx.fillRect(0, outH - barH, outW, barH);
      ctx.fillStyle = "#f0d2ff";
      ctx.fillRect(24, outH - barH + 17, 20, 20);
      ctx.fillStyle = baseColor;
      ctx.fillRect(26, outH - barH + 19, 16, 16);

      const finishName = FINISH_OPTIONS.find((f) => f.id === finish)?.name ?? finish;
      const sheenLabel = gloss >= 70 ? "High Gloss" : gloss >= 38 ? "Satin" : "Matte";
      ctx.fillStyle = "#f7f1fa";
      ctx.font = "500 16px sans-serif";
      ctx.fillText(`Liberty Epoxy  |  ${finishName} (${sheenLabel})  |  Base ${baseColor.toUpperCase()}`, 56, outH - 22);

      const link = document.createElement("a");
      link.download = "liberty-epoxy-floor-preview.png";
      link.href = exportCanvas.toDataURL("image/png");
      link.click();
      setActionStatus("Preview image downloaded.");
    } catch {
      setActionStatus("Could not export this photo. Send your color choices directly with your quote below.");
    }
  };

  const handleSendToQuote = () => {
    const summary = formatFloorDesignSummary({
      finish,
      baseColor,
      accentColor,
      blendColor,
      gloss,
      coverage,
      visionText,
      spaceLabel,
    });
    if (onUseForQuote) {
      onUseForQuote(summary);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  const activeFinishMeta = FINISH_OPTIONS.find((f) => f.id === finish) ?? FINISH_OPTIONS[0];
  const sheenText = gloss >= 70 ? "High Gloss" : gloss >= 38 ? "Satin" : "Matte";

  return (
    <section
      data-tone="deep"
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground",
        className
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-start gap-[clamp(1.25rem,2vw,1.75rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
            {label && (
              <motion.div
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: kit.fast, ease: wipe }}
                className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
              >
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.fast, delay: kit.fast }}
                  className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase"
                >
                  {label}
                </motion.p>
              </motion.div>
            )}
            <MaskedLineReveal
              tag="h2"
              text={title}
              stagger={0.06}
              duration={kit.base}
              ease={kit.ease}
              className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          </div>
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: "1rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="max-w-[30rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* Main interactive workbench */}
        <motion.div
          initial={reduce ? false : { opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
          className="mt-[clamp(1.5rem,2.5vw,2.25rem)] grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6"
        >
          {/* Left: Interactive Photo Preview */}
          <div className="flex flex-col gap-3 lg:sticky lg:top-[5.5rem] lg:col-span-7 xl:col-span-8">
            {/* Space selector + Upload trigger */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Choose a room photo">
                {SAMPLE_SPACES.map((space) => {
                  const active = !uploadedUrl && sampleId === space.id;
                  return (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => handleSelectSample(space.id)}
                      aria-pressed={active}
                      className={cn(
                        "cursor-pointer rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase transition-colors",
                        active
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-input hover:text-foreground"
                      )}
                    >
                      {space.label}
                    </button>
                  );
                })}
                {uploadedUrl && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent px-3 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-accent-foreground">
                    <span className="max-w-[9rem] truncate">{uploadedName || "Your Space"}</span>
                    <button
                      type="button"
                      onClick={() => handleSelectSample(SAMPLE_SPACES[0].id)}
                      aria-label="Remove uploaded photo"
                      className="cursor-pointer rounded-full p-0.5 hover:bg-black/15"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                  aria-label="Upload a photo of your space"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-primary inline-flex items-center gap-2 rounded-full"
                >
                  <Upload className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="btn-label">Upload Your Photo</span>
                </button>
              </div>
            </div>

            {/* Interactive Preview Stage */}
            <div
              ref={stageRef}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={handleDrop}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              className={cn(
                "relative aspect-[16/10] w-full select-none overflow-hidden rounded-[var(--radius-card)] border bg-card transition-colors",
                isDraggingFile ? "border-accent ring-2 ring-accent/60" : "border-border",
                editFloorMode ? "cursor-default" : "cursor-ew-resize touch-none"
              )}
              role="region"
              aria-label="Epoxy floor live preview canvas"
            >
              {/* Original photo */}
              <img
                ref={photoRef}
                src={imageSrc}
                alt={imageAlt}
                draggable={false}
                className="pointer-events-none absolute inset-0 size-full object-cover"
              />

              {/* Before / After epoxy preview layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath: `inset(0 0 0 ${editFloorMode ? 0 : splitPercent}%)`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: clipPoly,
                  }}
                >
                  {/* Procedural epoxy coating */}
                  <canvas
                    ref={textureCanvasRef}
                    width={CANVAS_W}
                    height={CANVAS_H}
                    className="absolute inset-0 size-full object-cover"
                    style={{ opacity: intensity / 100 }}
                  />
                  {/* Room lighting & shadow pass from original photo */}
                  <img
                    src={imageSrc}
                    alt=""
                    draggable={false}
                    className="absolute inset-0 size-full object-cover"
                    style={{
                      opacity: shadowOpacity,
                      mixBlendMode: baseLum > 0.5 ? "multiply" : "soft-light",
                    }}
                  />
                  {/* Specular clearcoat reflection */}
                  <div
                    className="absolute inset-0"
                    style={{
                      opacity: sheenOpacity,
                      mixBlendMode: "screen",
                      background:
                        "linear-gradient(125deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.06) 34%, rgba(255,255,255,0.44) 64%, rgba(255,255,255,0.02) 100%)",
                    }}
                  />
                  {/* Subtle top-edge depth vignette along wall seam */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.28) 42%, rgba(0,0,0,0.04) 70%, rgba(0,0,0,0.16) 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Floor corner adjustment handles */}
              {editFloorMode && (
                <>
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 size-full"
                  >
                    <polygon
                      points={quad.map((p) => `${p.x * 100},${p.y * 100}`).join(" ")}
                      fill="rgba(240, 210, 255, 0.08)"
                      stroke="var(--accent)"
                      strokeWidth="0.6"
                      strokeDasharray="2 1.5"
                    />
                  </svg>
                  {quad.map((pt, i) => {
                    const labels = ["Top left", "Top right", "Bottom right", "Bottom left"];
                    return (
                      <button
                        key={labels[i]}
                        type="button"
                        aria-label={`Drag ${labels[i]} floor corner`}
                        onPointerDown={(e) => handleCornerPointerDown(i, e)}
                        style={{
                          left: `${pt.x * 100}%`,
                          top: `${pt.y * 100}%`,
                        }}
                        className="absolute flex size-7 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none items-center justify-center rounded-full border-2 border-deep bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-110 active:cursor-grabbing"
                      >
                        <span className="size-2 rounded-full bg-deep" aria-hidden="true" />
                      </button>
                    );
                  })}
                </>
              )}

              {/* Before / After split handle */}
              {!editFloorMode && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-px bg-white/85 shadow-[0_0_12px_rgba(0,0,0,0.65)]"
                    style={{ left: `${splitPercent}%` }}
                  >
                    <div className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-deep/90 text-foreground backdrop-blur-sm">
                      <SlidersHorizontal className="size-4 rotate-90" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="pointer-events-none absolute left-3 top-3 rounded-[var(--radius-card)] bg-deep/80 px-2.5 py-1 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground backdrop-blur-sm">
                    Original
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 rounded-[var(--radius-card)] bg-accent px-2.5 py-1 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-accent-foreground">
                    {activeFinishMeta.name}
                  </span>
                </>
              )}

              {/* Live color chip readout bottom-left */}
              <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-[var(--radius-card)] border border-white/15 bg-deep/85 px-2.5 py-1.5 backdrop-blur-sm">
                <div className="flex items-center -space-x-1.5">
                  <span
                    className="size-4 rounded-full border border-white/40"
                    style={{ backgroundColor: baseColor }}
                  />
                  {finish !== "solid" && (
                    <span
                      className="size-4 rounded-full border border-white/40"
                      style={{ backgroundColor: accentColor }}
                    />
                  )}
                  {(finish === "flake" || finish === "quartz" || finish === "metallic") && (
                    <span
                      className="size-4 rounded-full border border-white/40"
                      style={{ backgroundColor: blendColor }}
                    />
                  )}
                </div>
                <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground">
                  {sheenText} · {baseColor.toUpperCase()}
                </span>
              </div>

              {/* Drop zone overlay */}
              {isDraggingFile && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-deep/85 backdrop-blur-sm">
                  <Upload className="size-8 text-accent" aria-hidden="true" />
                  <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground">
                    Drop your space photo to preview
                  </p>
                </div>
              )}
            </div>

            {/* Stage action toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditFloorMode((prev) => !prev)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase transition-colors",
                    editFloorMode
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-card text-foreground hover:border-accent/60"
                  )}
                >
                  <Move className="size-3.5" aria-hidden="true" />
                  {editFloorMode ? "Done Adjusting Floor" : "Adjust Floor Area"}
                </button>

                {editFloorMode && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {FLOOR_SHAPE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setQuad(preset.quad)}
                        className="cursor-pointer rounded-full border border-border bg-transparent px-3 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                )}

                {!editFloorMode && finish !== "solid" && (
                  <button
                    type="button"
                    onClick={() => setSeed((s) => s + 37)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground transition-colors hover:border-accent/60"
                  >
                    <RefreshCw className="size-3.5" aria-hidden="true" />
                    Shuffle Pattern
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleDownloadPreview}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-foreground transition-colors hover:border-accent/60"
              >
                <Download className="size-3.5" aria-hidden="true" />
                Save PNG
              </button>
            </div>

            {actionStatus ? (
              <p role="status" className="text-[length:var(--text-label)] text-accent">
                {actionStatus}
              </p>
            ) : (
              <p className="text-[length:var(--text-label)] text-muted-foreground">
                General visual preview to explore colors and finishes in your space. Exact samples are matched before installation.
              </p>
            )}
          </div>

          {/* Right: Controls Panel */}
          <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border bg-card p-4 sm:p-5 lg:col-span-5 xl:col-span-4">
            {/* Step 1: Describe your idea */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-accent" aria-hidden="true" />
                <h3 className="text-[length:var(--text-body)] font-medium leading-[1.2] text-foreground [font-family:var(--font-body)]">
                  Put Your Idea Into Words
                </h3>
              </div>
              <textarea
                value={visionText}
                onChange={(e) => setVisionText(e.target.value)}
                onKeyDown={handleVisionKeyDown}
                rows={2}
                placeholder="e.g. Dark navy metallic swirls with liquid silver and a glossy finish"
                aria-label="Describe your ideal epoxy floor colors and style"
                className="w-full resize-none rounded-[var(--radius-card)] border border-input bg-background/60 px-3 py-2.5 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground/75 outline-none transition-colors focus:border-accent"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleApplyVision()}
                  className="btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-full"
                >
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  <span className="btn-label">Preview My Vision</span>
                </button>
              </div>
              {visionFeedback && (
                <p role="status" className="text-[length:var(--text-label)] leading-[1.4] text-accent">
                  {visionFeedback}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {VISION_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className="cursor-pointer rounded-full border border-border bg-background/40 px-2.5 py-1 text-[length:var(--text-label)] text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px w-full bg-border" />

            {/* Step 2: Finish style */}
            <div className="flex flex-col gap-2.5">
              <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Finish Style
              </span>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Choose epoxy finish style">
                {FINISH_OPTIONS.map((opt) => {
                  const active = finish === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinish(opt.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex cursor-pointer flex-col items-start gap-0.5 rounded-[var(--radius-card)] border px-3 py-2.5 text-left transition-colors",
                        active
                          ? "border-accent bg-accent/12 text-foreground"
                          : "border-border bg-background/35 text-muted-foreground hover:border-input hover:text-foreground"
                      )}
                    >
                      <span className="text-[length:var(--text-small)] font-medium leading-tight text-foreground">
                        {opt.name}
                      </span>
                      <span className="text-[length:var(--text-label)] leading-snug text-muted-foreground">
                        {opt.tagline}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px w-full bg-border" />

            {/* Step 3: Color preferences */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Palette className="size-4 text-accent" aria-hidden="true" />
                  <h3 className="text-[length:var(--text-body)] font-medium leading-[1.2] text-foreground [font-family:var(--font-body)]">
                    Color Preferences
                  </h3>
                </div>
                <span className="font-[family-name:var(--font-label)] text-[0.7rem] uppercase text-accent">
                  Full Spectrum
                </span>
              </div>
              <ColorPickerRow
                label="Base Coat Color"
                value={baseColor}
                swatches={BASE_SWATCHES}
                customSwatches={customSwatches}
                isOpen={activePicker === "base"}
                onToggleOpen={() => handleTogglePicker("base")}
                onChange={setBaseColor}
                onSaveSwatch={handleSaveSwatch}
                onRemoveSwatch={handleRemoveSwatch}
              />
              {finish !== "solid" && (
                <ColorPickerRow
                  label={finish === "metallic" ? "Metallic Swirl Color" : "Primary Flake / Grain Color"}
                  value={accentColor}
                  swatches={ACCENT_SWATCHES}
                  customSwatches={customSwatches}
                  isOpen={activePicker === "accent"}
                  onToggleOpen={() => handleTogglePicker("accent")}
                  onChange={setAccentColor}
                  onSaveSwatch={handleSaveSwatch}
                  onRemoveSwatch={handleRemoveSwatch}
                />
              )}
              {(finish === "flake" || finish === "quartz" || finish === "metallic") && (
                <ColorPickerRow
                  label={finish === "metallic" ? "Deep Vein Tone" : "Secondary Blend Color"}
                  value={blendColor}
                  swatches={BASE_SWATCHES.slice(0, 6).concat(ACCENT_SWATCHES.slice(0, 2))}
                  customSwatches={customSwatches}
                  isOpen={activePicker === "blend"}
                  onToggleOpen={() => handleTogglePicker("blend")}
                  onChange={setBlendColor}
                  onSaveSwatch={handleSaveSwatch}
                  onRemoveSwatch={handleRemoveSwatch}
                />
              )}
            </div>

            <div className="h-px w-full bg-border" />

            {/* Step 4: Fine tuning */}
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground">
                  <span>Color Coverage</span>
                  <span className="tabular-nums text-foreground">{intensity}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={100}
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-input accent-[var(--accent)]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground">
                  <span>Surface Sheen</span>
                  <span className="text-foreground">{sheenText}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={gloss}
                  onChange={(e) => setGloss(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-input accent-[var(--accent)]"
                />
              </label>

              {finish !== "solid" && (
                <label className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground">
                    <span>
                      {finish === "metallic" ? "Swirl Movement" : "Flake / Grain Density"}
                    </span>
                    <span className="tabular-nums text-foreground">{coverage}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={coverage}
                    onChange={(e) => setCoverage(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-input accent-[var(--accent)]"
                  />
                </label>
              )}
            </div>

            {/* Selection summary & Send to quote */}
            <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border bg-background/50 p-3.5">
              <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground">
                Your Design Summary
              </p>
              <p className="text-[length:var(--text-small)] leading-[1.45] text-foreground">
                {activeFinishMeta.name} ({sheenText}) in {findColorName(baseColor)}
                {finish !== "solid" ? ` with ${findColorName(accentColor)}` : ""}.
              </p>
              <button
                type="button"
                onClick={handleSendToQuote}
                className="btn-pair group inline-flex w-full items-center gap-[2px] rounded-full"
              >
                <div className="btn-primary flex-1">
                  <p className="btn-label">Use This Design for Quote</p>
                </div>
                <div className="btn-primary size-[2.5rem] shrink-0 px-0">
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="size-[0.875rem] group-hover:rotate-45 group-focus-visible:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FloorVisualizer;
