import { AlertsBlock } from "./components/alerts-block";
import { ChatBlock } from "./components/chat-block";
import { ControlCenterBlock } from "./components/control-center-block";
import { DesignToolBlock } from "./components/design-tool-block";
import { EditorBlock } from "./components/editor-block";
import { InputsBlock } from "./components/inputs-block";
import { MenuBlock } from "./components/menu-block";
import { NavListBlock } from "./components/nav-list-block";
import { PaginationBlock } from "./components/pagination-block";
import { PlayerBlock } from "./components/player-block";
import { RatingBlock } from "./components/rating-block";
import { ReactionsBlock } from "./components/reactions-block";
import { SettingsBlock } from "./components/settings-block";
import { TabsBlock } from "./components/tabs-block";
import { TagsBlock } from "./components/tags-block";
import { TasksBlock } from "./components/tasks-block";
import { ToolbarBlock } from "./components/toolbar-block";
import { WeatherBlock } from "./components/weather-block";

export function App() {
  return (
    <main className="mx-auto grid grid-cols-3 gap-12 p-12">
      <ControlCenterBlock />
      <InputsBlock />
      <TagsBlock />
      <NavListBlock />
      <ReactionsBlock />
      <ToolbarBlock />
      <AlertsBlock />
      <PlayerBlock />
      <EditorBlock />
      <WeatherBlock />
      <DesignToolBlock />
      <MenuBlock />
      <SettingsBlock />
      <TabsBlock />
      <PaginationBlock />
      <RatingBlock />
      <ChatBlock />
      <TasksBlock />
    </main>
  );
}
