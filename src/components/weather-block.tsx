import type { LucideIcon } from "lucide-react";
import {
  Cloud,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Sun,
  Sunrise,
  Sunset,
  Wind,
} from "lucide-react";
import { Card } from "./card";
import { Skeleton } from "./skeleton";

const forecast: { day: string; icon: LucideIcon; temp: number }[] = [
  { day: "Mon", icon: Sun, temp: 14 },
  { day: "Tue", icon: CloudSun, temp: 12 },
  { day: "Wed", icon: Cloud, temp: 10 },
  { day: "Thu", icon: CloudRain, temp: 8 },
  { day: "Fri", icon: CloudLightning, temp: 9 },
  { day: "Sat", icon: CloudSnow, temp: 1 },
  { day: "Sun", icon: CloudDrizzle, temp: 4 },
];

const details: {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
}[] = [
  { id: "wind", label: "Wind", icon: Wind, value: "14 km/h" },
  { id: "humidity", label: "Humidity", icon: Droplets, value: "64%" },
  { id: "sunrise", label: "Sunrise", icon: Sunrise, value: "07:12" },
  { id: "sunset", label: "Sunset", icon: Sunset, value: "17:24" },
];

export function WeatherBlock() {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <CloudSun className="size-14 shrink-0" />
        <span className="text-4xl font-semibold tabular-nums">13°</span>
        <div className="ml-auto w-1/3 space-y-3">
          <Skeleton />
          <Skeleton className="w-2/3" />
        </div>
      </div>

      <ol className="grid grid-cols-7 gap-1">
        {forecast.map(({ day, icon: Icon, temp }, i) => (
          <li
            className={`rounded-control flex flex-col items-center gap-2.5 py-3 ${
              i === 0 ? "bg-fill" : ""
            }`}
            key={day}
          >
            <span className="text-fg-muted text-xs">{day}</span>
            <Icon className="size-6" />
            <span className="text-sm font-medium tabular-nums">{temp}°</span>
          </li>
        ))}
      </ol>

      <dl className="grid grid-cols-4 gap-2">
        {details.map(({ id, icon: Icon, label, value }) => (
          <div
            className="rounded-control bg-fill flex flex-col items-center gap-1.5 py-2.5"
            key={id}
            title={label}
          >
            <dt className="text-fg-muted">
              <Icon aria-label={label} className="size-[18px]" />
            </dt>
            <dd className="text-xs font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
