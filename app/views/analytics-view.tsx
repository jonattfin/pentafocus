import { Box, Flex, Grid, Heading, Stack, Text } from "@chakra-ui/react";
import { StatCard } from "../components/stat-card";
import { Icon } from "../icons";
import { elements, formatFocusTime } from "../pentafocus-data";
import type { FocusSummary, Task } from "../types";

export function AnalyticsView({
  summary,
  tasks,
}: {
  summary: FocusSummary;
  tasks: Task[];
}) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const maxMinutes = Math.max(...summary.weekMinutes, 60);
  const doneTasks = tasks.filter((task) => task.done).length;
  const completionRate = tasks.length
    ? Math.round((doneTasks / tasks.length) * 100)
    : 0;

  return (
    <Stack className="page-content" gap="6">
      <Box className="page-intro">
        <Text className="eyebrow">
          <Icon name="chart" size={14} /> YOUR GROWING RHYTHM
        </Text>
        <Heading as="h1" className="page-title">
          Focus, over time.
        </Heading>
        <Text className="page-description">
          Notice the small wins. They have a way of becoming something bigger.
        </Text>
      </Box>
      <Grid className="stats-grid analytics-stats">
        <StatCard
          label="Focus time"
          value={formatFocusTime(summary.focusMinutes)}
          icon="clock"
          detail="Tracked here"
        />
        <StatCard
          label="Voyages"
          value={String(summary.sessions)}
          icon="target"
          detail="Completed"
        />
        <StatCard
          label="Streak"
          value={`${summary.streak} ${summary.streak === 1 ? "day" : "days"}`}
          icon="fire"
          detail="Current run"
        />
        <StatCard
          label="Task completion"
          value={`${completionRate}%`}
          icon="check"
          detail={`${doneTasks} of ${tasks.length} tasks`}
        />
      </Grid>
      <Grid className="analytics-grid">
        <Box className="chart-card">
          <Flex
            className="section-heading"
            align="flex-start"
            justify="space-between"
          >
            <Box>
              <Text className="eyebrow">CONSISTENCY, NOT PERFECTION</Text>
              <Heading as="h2" className="card-title">
                Your focus this week
              </Heading>
            </Box>
            <span className="chart-period">Last 7 days</span>
          </Flex>
          <Flex
            className="weekly-chart"
            align="flex-end"
            justify="space-around"
          >
            {summary.weekMinutes.map((dayMinutes, index) => (
              <Flex
                key={`${days[index]}-${index}`}
                className="chart-column"
                direction="column"
                align="center"
              >
                <Text className="chart-value">
                  {dayMinutes ? formatFocusTime(dayMinutes) : ""}
                </Text>
                <Box className="chart-bar-track">
                  <Box
                    className={`chart-bar${index === summary.weekMinutes.length - 1 ? " is-today" : ""}`}
                    style={{
                      height: `${Math.max((dayMinutes / maxMinutes) * 100, dayMinutes ? 12 : 3)}%`,
                    }}
                  />
                </Box>
                <Text className="chart-day">{days[index]}</Text>
              </Flex>
            ))}
          </Flex>
        </Box>
        <Box className="chart-card element-chart-card">
          <Text className="eyebrow">YOUR ELEMENTAL ENERGY</Text>
          <Heading as="h2" className="card-title">
            Where tasks land
          </Heading>
          <Stack className="element-breakdown" gap="4">
            {elements.map((element) => {
              const count = tasks.filter(
                (task) => task.element === element.id,
              ).length;
              const width = tasks.length ? (count / tasks.length) * 100 : 0;
              return (
                <Box key={element.id}>
                  <Flex
                    className="breakdown-label"
                    align="center"
                    justify="space-between"
                  >
                    <Flex align="center" gap="2">
                      <span
                        className="breakdown-dot"
                        style={{ backgroundColor: element.color }}
                      />
                      <Text>{element.name}</Text>
                    </Flex>
                    <Text>{count}</Text>
                  </Flex>
                  <Box className="breakdown-track">
                    <Box
                      className="breakdown-fill"
                      style={{
                        width: `${width}%`,
                        backgroundColor: element.color,
                      }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Box>
      </Grid>
      <Box className="analytics-note">
        <span className="notes-icon">
          <Icon name="spark" size={17} />
        </span>
        <Text>
          Your stats are private and saved only in this browser. Every voyage
          starts at zero and grows with you.
        </Text>
      </Box>
    </Stack>
  );
}
