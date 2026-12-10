"use client";

import { Box, Flex } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Sidebar, TopBar } from "./components/sidebar";
import { usePentaFocus } from "./hooks/use-pentafocus";
import { quotes } from "./pentafocus-data";
import type { ViewId } from "./types";
import { AnalyticsView } from "./views/analytics-view";
import { OverviewView } from "./views/overview-view";
import { WorkspaceView } from "./views/workspace-view";

export default function PentaFocusApp() {
  const [view, setView] = useState<ViewId>("overview");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [dateLabel, setDateLabel] = useState("");
  const focus = usePentaFocus();

  useEffect(() => {
    setDateLabel(
      new Intl.DateTimeFormat("en", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }).format(new Date()),
    );
  }, []);

  function showNextQuote() {
    setQuoteIndex((index) => (index + 1) % quotes.length);
  }

  return (
    <Flex className="app-shell">
      <Sidebar view={view} onNavigate={setView} />
      <Box as="main" className="main-panel">
        <TopBar dateLabel={dateLabel} />
        {view === "overview" && (
          <OverviewView
            {...focus}
            onNavigate={setView}
            onQuote={showNextQuote}
            quote={quotes[quoteIndex]}
          />
        )}
        {view === "workspace" && <WorkspaceView {...focus} />}
        {view === "analytics" && (
          <AnalyticsView summary={focus.summary} tasks={focus.tasks} />
        )}
      </Box>
    </Flex>
  );
}
