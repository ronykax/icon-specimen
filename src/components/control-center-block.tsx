import type { LucideIcon } from "lucide-react";
import {
  Bluetooth,
  Calculator,
  Camera,
  Flashlight,
  Moon,
  Plane,
  Sun,
  SunDim,
  Timer,
  Volume1,
  Volume2,
  VolumeX,
  Wifi,
} from "lucide-react";
import type { ChangeEvent } from "react";
import { useCallback, useState } from "react";
import { Card } from "./card";

interface TileDef {
  icon: LucideIcon;
  id: string;
  /** Toggle tiles have an initial state; action tiles don't. */
  initial?: boolean;
  label: string;
}

const tiles: TileDef[] = [
  { id: "wifi", label: "Wi-Fi", icon: Wifi, initial: true },
  { id: "bluetooth", label: "Bluetooth", icon: Bluetooth, initial: true },
  { id: "airplane", label: "Airplane mode", icon: Plane, initial: false },
  { id: "focus", label: "Do not disturb", icon: Moon, initial: false },
  { id: "flashlight", label: "Flashlight", icon: Flashlight, initial: false },
  { id: "timer", label: "Timer", icon: Timer },
  { id: "calculator", label: "Calculator", icon: Calculator },
  { id: "camera", label: "Camera", icon: Camera },
];

const DIM_BELOW = 40;
const LOUD_FROM = 50;

function Tile({ icon: Icon, label, initial }: TileDef) {
  const [on, setOn] = useState(initial ?? false);
  const toggle = useCallback(() => setOn((v) => !v), []);
  const isToggle = initial !== undefined;

  return (
    <button
      aria-label={label}
      aria-pressed={isToggle ? on : undefined}
      className={`rounded-control flex aspect-square items-center justify-center transition-colors ${
        on ? "bg-accent text-accent-fg" : "bg-fill text-fg hover:bg-fill-strong"
      }`}
      onClick={isToggle ? toggle : undefined}
      title={label}
      type="button"
    >
      <Icon className="size-6" />
    </button>
  );
}

interface SliderProps {
  icon: LucideIcon;
  label: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  value: number;
}

function Slider({ icon: Icon, label, onChange, value }: SliderProps) {
  return (
    <label className="rounded-control bg-fill relative flex h-12 items-center overflow-hidden">
      <span
        className="bg-fill-strong absolute inset-y-0 left-0"
        style={{ width: `${value}%` }}
      />
      <Icon className="text-fg relative ml-4 size-5" />
      <input
        aria-label={label}
        className="absolute inset-0 cursor-pointer opacity-0"
        max={100}
        min={0}
        onChange={onChange}
        type="range"
        value={value}
      />
    </label>
  );
}

export function ControlCenterBlock() {
  const [brightness, setBrightness] = useState(70);
  const [volume, setVolume] = useState(45);

  const handleBrightness = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setBrightness(Number(e.target.value)),
    []
  );
  const handleVolume = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setVolume(Number(e.target.value)),
    []
  );

  let VolumeIcon = Volume2;
  if (volume === 0) {
    VolumeIcon = VolumeX;
  } else if (volume < LOUD_FROM) {
    VolumeIcon = Volume1;
  }

  return (
    <Card>
      <div className="grid grid-cols-4 gap-3">
        {tiles.map((tile) => (
          <Tile key={tile.id} {...tile} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Slider
          icon={brightness < DIM_BELOW ? SunDim : Sun}
          label="Brightness"
          onChange={handleBrightness}
          value={brightness}
        />
        <Slider
          icon={VolumeIcon}
          label="Volume"
          onChange={handleVolume}
          value={volume}
        />
      </div>
    </Card>
  );
}
