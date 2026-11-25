import { ControlCenterBlock } from "./components/control-center-block";
import { DesignToolBlock } from "./components/design-tool-block";
import { MenuBlock } from "./components/menu-block";
import { NavListBlock } from "./components/nav-list-block";
import { PlayerBlock } from "./components/player-block";
import { RatingBlock } from "./components/rating-block";
import { SettingsBlock } from "./components/settings-block";
import { TabsBlock } from "./components/tabs-block";
import { WeatherBlock } from "./components/weather-block";

export function App() {
  return (
    <main className="mx-auto grid grid-cols-3 gap-12 p-12">
      <ControlCenterBlock />
      <NavListBlock />
      <PlayerBlock />
      <WeatherBlock />
      <DesignToolBlock />
      <MenuBlock />
      <SettingsBlock />
      <TabsBlock />
      <RatingBlock />
    </main>
  );
}
