import { createBrowserRouter } from "react-router";
import { MainLayout } from "./layouts/MainLayout";
import { WelcomePage } from "./pages/WelcomePage";
import { SleepPage } from "./pages/SleepPage";
import { SleepMusicPage } from "./pages/SleepMusicPage";
import { TrackDetailsPage } from "./pages/TrackDetailsPage";
import { PlayerPage } from "./pages/PlayerPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: WelcomePage },
      { path: "sleep", Component: SleepPage },
      { path: "sleep-music", Component: SleepMusicPage },
      { path: "track/:id", Component: TrackDetailsPage },
      { path: "play/:id", Component: PlayerPage },
    ],
  },
]);
