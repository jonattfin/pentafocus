import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { BrandMark, Icon } from "../icons";
import type { Task } from "../types";

export function OrbitVisual({
  activeTask,
  isRunning,
}: {
  activeTask?: Task;
  isRunning: boolean;
}) {
  return (
    <Box className={`orbit-card${isRunning ? " orbit-active" : ""}`}>
      <Flex
        className="section-heading orbit-heading"
        align="flex-start"
        justify="space-between"
      >
        <Box>
          <Text className="eyebrow">
            <Icon name="target" size={14} /> PLANET PENTA
          </Text>
          <Heading as="h3" className="card-title">
            Your orbit
          </Heading>
        </Box>
        <span className="orbit-count">{activeTask ? "01" : "00"} / 01</span>
      </Flex>
      <Box className="orbit-stage">
        <span className="orbit-path orbit-path-one" />
        <span className="orbit-path orbit-path-two" />
        <span className="orbit-planet">
          <BrandMark />
        </span>
        <span className="orbit-satellite">
          <span />
        </span>
        <span className="orbit-star star-one">✦</span>
        <span className="orbit-star star-two">·</span>
      </Box>
      <Text className="orbit-task">
        {activeTask ? activeTask.title : "No tasks in orbit yet"}
      </Text>
      <Text className="orbit-caption">
        {activeTask
          ? "Target locked and ready for your next sprint."
          : "Target-lock a task from your matrix to begin."}
      </Text>
    </Box>
  );
}
