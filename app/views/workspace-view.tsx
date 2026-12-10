import { Box, Grid, Heading, Stack, Text } from "@chakra-ui/react";
import { FocusTimer } from "../components/focus-timer";
import { MissionNotes } from "../components/mission-notes";
import { OrbitVisual } from "../components/orbit-visual";
import { PlaneteerMatrix } from "../components/planeteer-matrix";
import { Icon } from "../icons";
import type { WorkspaceViewProps } from "../types";

export function WorkspaceView({
  activeTask,
  isRunning,
  minutes,
  notes,
  onAddTask,
  onDeleteTask,
  onNotesChange,
  onSelectDuration,
  onTaskDraftChange,
  onTaskElementChange,
  onToggleComplete,
  onToggleOrbit,
  onToggleTimer,
  onResetTimer,
  progress,
  taskDraft,
  taskElement,
  tasks,
  timeLeft,
}: WorkspaceViewProps) {
  return (
    <Stack className="page-content" gap="6">
      <Box className="page-intro">
        <Text className="eyebrow">
          <Icon name="target" size={14} /> MISSION CONTROL
        </Text>
        <Heading as="h1" className="page-title">
          Your workspace
        </Heading>
        <Text className="page-description">
          Everything you need for a calm, clear stretch of deep work.
        </Text>
      </Box>
      <Grid className="workspace-top">
        <FocusTimer
          activeTask={activeTask}
          isRunning={isRunning}
          minutes={minutes}
          onResetTimer={onResetTimer}
          onSelectDuration={onSelectDuration}
          onToggleTimer={onToggleTimer}
          progress={progress}
          timeLeft={timeLeft}
          compact
        />
        <OrbitVisual activeTask={activeTask} isRunning={isRunning} />
      </Grid>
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
      />
      <MissionNotes notes={notes} onNotesChange={onNotesChange} />
    </Stack>
  );
}
