import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";
import { FocusTimer } from "../components/focus-timer";
import { MissionNotes } from "../components/mission-notes";
import { OrbitVisual } from "../components/orbit-visual";
import { PlaneteerMatrix } from "../components/planeteer-matrix";
import { StatCard } from "../components/stat-card";
import { Icon } from "../icons";
import { formatFocusTime } from "../pentafocus-data";
import type { OverviewViewProps } from "../types";

export function OverviewView({
  activeTask,
  completedTasks,
  isRunning,
  minutes,
  notes,
  onAddTask,
  onDeleteTask,
  onNavigate,
  onNotesChange,
  onQuote,
  onSelectDuration,
  onTaskDraftChange,
  onTaskElementChange,
  onToggleComplete,
  onToggleOrbit,
  onToggleTimer,
  onResetTimer,
  pendingTasks,
  progress,
  quote,
  summary,
  taskDraft,
  taskElement,
  tasks,
  timeLeft,
}: OverviewViewProps) {
  return (
    <Stack className="page-content" gap="6">
      <Flex className="page-intro" align="flex-end" justify="space-between">
        <Box>
          <Text className="eyebrow">
            <Icon name="spark" size={14} /> YOUR PERSONAL FOCUS ENGINE
          </Text>
          <Heading as="h1" className="page-title">
            Your focus, in orbit.
          </Heading>
          <Text className="page-description">
            Bring your big ideas a little closer, one thoughtful sprint at a
            time.
          </Text>
        </Box>
        <Button className="text-button" variant="ghost" onClick={onQuote}>
          <Icon name="refresh" size={15} /> New thought
        </Button>
      </Flex>

      <Box className="overview-hero">
        <FocusTimer
          activeTask={activeTask}
          isRunning={isRunning}
          minutes={minutes}
          onResetTimer={onResetTimer}
          onSelectDuration={onSelectDuration}
          onToggleTimer={onToggleTimer}
          progress={progress}
          timeLeft={timeLeft}
        />
        <Box className="quote-card">
          <span className="quote-mark">“</span>
          <Text className="quote-text">{quote}</Text>
          <Text className="quote-credit">— A note to your future self</Text>
          <Box className="quote-stars">
            <span>✦</span>
            <span>·</span>
            <span>✦</span>
          </Box>
        </Box>
      </Box>

      <Grid className="stats-grid">
        <StatCard
          label="Focus time"
          value={formatFocusTime(summary.focusMinutes)}
          icon="clock"
          detail="This week"
        />
        <StatCard
          label="Voyages finished"
          value={String(summary.sessions)}
          icon="target"
          detail="Little wins add up"
        />
        <StatCard
          label="Day streak"
          value={`${summary.streak} ${summary.streak === 1 ? "day" : "days"}`}
          icon="fire"
          detail="Keep the rhythm"
        />
        <StatCard
          label="Tasks in motion"
          value={String(pendingTasks)}
          icon="grid"
          detail={`${completedTasks} completed`}
        />
      </Grid>

      <Stack className="overview-lower" gap="4">
        <PlaneteerMatrix
          onAddTask={onAddTask}
          onDeleteTask={onDeleteTask}
          onTaskDraftChange={onTaskDraftChange}
          onTaskElementChange={onTaskElementChange}
          onToggleComplete={onToggleComplete}
          onToggleOrbit={onToggleOrbit}
          taskDraft={taskDraft}
          taskElement={taskElement}
          tasks={tasks}
          compact
        />
        <Grid className="overview-tools">
          <OrbitVisual activeTask={activeTask} isRunning={isRunning} />
          <MissionNotes notes={notes} onNotesChange={onNotesChange} />
        </Grid>
      </Stack>
      <Flex className="bottom-hint" align="center" justify="space-between">
        <Text>One mind. Five elements. Infinite possibility.</Text>
        <Button
          variant="ghost"
          className="text-button"
          onClick={() => onNavigate("workspace")}
        >
          Open workspace <Icon name="arrow" size={15} />
        </Button>
      </Flex>
    </Stack>
  );
}
