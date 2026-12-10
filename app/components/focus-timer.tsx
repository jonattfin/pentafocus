import { Box, Button, Flex, Heading, IconButton, Text } from "@chakra-ui/react";
import { Icon } from "../icons";
import { formatTime } from "../pentafocus-data";
import type { TimerProps } from "../types";

export function FocusTimer({
  activeTask,
  isRunning,
  minutes,
  onResetTimer,
  onSelectDuration,
  onToggleTimer,
  progress,
  timeLeft,
  compact = false,
}: TimerProps) {
  return (
    <Box className={`timer-card${compact ? " timer-card-compact" : ""}`}>
      <Flex
        className="timer-card-heading"
        align="center"
        justify="space-between"
      >
        <Box>
          <Text className="eyebrow">
            <Icon name="activity" size={14} /> FOCUS VOYAGE
          </Text>
          <Heading as="h2" className="timer-heading">
            Find your flow
          </Heading>
        </Box>
        <IconButton
          aria-label="Reset timer"
          className="reset-button"
          variant="ghost"
          onClick={onResetTimer}
        >
          <Icon name="refresh" size={17} />
        </IconButton>
      </Flex>
      <Flex className="timer-content" align="center" justify="space-between">
        <Box className="timer-copy">
          <Text className="timer-hint">
            {activeTask ? "TARGET LOCKED" : "A QUIET MOMENT FOR YOU"}
          </Text>
          <Text className="timer-task">
            {activeTask ? activeTask.title : "Make space for your best work."}
          </Text>
          <Button
            className={`voyage-button${isRunning ? " is-paused" : ""}`}
            onClick={onToggleTimer}
          >
            <Icon name={isRunning ? "pause" : "play"} size={16} />
            {isRunning ? "Pause voyage" : "Start voyage"}
          </Button>
        </Box>
        <Box
          className="timer-dial"
          aria-label={`${formatTime(timeLeft)} remaining`}
        >
          <svg className="timer-svg" viewBox="0 0 180 180" aria-hidden="true">
            <circle className="timer-track" cx="90" cy="90" r="79" />
            <circle
              className="timer-progress"
              cx="90"
              cy="90"
              r="79"
              strokeDasharray={Math.PI * 158}
              strokeDashoffset={Math.PI * 158 * (1 - progress)}
            />
          </svg>
          <Box className="timer-readout">
            <Text className="timer-time">{formatTime(timeLeft)}</Text>
            <Text className="timer-mode">
              {isRunning ? "IN THE ZONE" : "DEEP FOCUS"}
            </Text>
          </Box>
        </Box>
      </Flex>
      <Flex className="duration-row" align="center" gap="2">
        <Text className="duration-label">SPRINT</Text>
        {[50, 25, 15].map((duration) => (
          <Button
            key={duration}
            className={`duration-button${minutes === duration ? " is-selected" : ""}`}
            variant="ghost"
            disabled={isRunning}
            onClick={() => onSelectDuration(duration)}
          >
            {duration} min
          </Button>
        ))}
        {isRunning && (
          <Text className="duration-running">Pause to change sprint</Text>
        )}
      </Flex>
    </Box>
  );
}
