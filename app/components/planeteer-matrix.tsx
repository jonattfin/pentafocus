import {
  Box,
  Button,
  Flex,
  Grid,
  IconButton,
  Input,
  Text,
} from "@chakra-ui/react";
import { Icon } from "../icons";
import { elements } from "../pentafocus-data";
import type { ElementDefinition, ElementId, MatrixProps, Task } from "../types";

export function PlaneteerMatrix({
  onAddTask,
  onDeleteTask,
  onTaskDraftChange,
  onTaskElementChange,
  onToggleComplete,
  onToggleOrbit,
  taskDraft,
  taskElement,
  tasks,
  compact = false,
}: MatrixProps) {
  return (
    <Box className="matrix-panel">
      <Flex
        className="matrix-header"
        align="flex-start"
        justify="space-between"
      >
        <Box>
          <Text className="eyebrow">
            <Icon name="grid" size={14} /> YOUR DECISION MATRIX
          </Text>
          <Text as="h2" className="card-title">
            Planeteer rings
          </Text>
          <Text className="section-copy">
            Give every task a place, then give your energy to the right one.
          </Text>
        </Box>
        <span className="task-count">
          {tasks.filter((task) => !task.done).length} open
        </span>
      </Flex>
      <form className="task-add-form" onSubmit={onAddTask}>
        <Input
          aria-label="New task"
          className="task-input"
          placeholder="Add a task to your matrix..."
          value={taskDraft}
          onChange={(event) => onTaskDraftChange(event.target.value)}
        />
        <select
          aria-label="Task category"
          className="category-select"
          value={taskElement}
          onChange={(event) =>
            onTaskElementChange(event.target.value as ElementId)
          }
        >
          {elements.map((element) => (
            <option key={element.id} value={element.id}>
              {element.name} · {element.action}
            </option>
          ))}
        </select>
        <Button
          className="add-task-button"
          type="submit"
          disabled={!taskDraft.trim()}
        >
          <Icon name="plus" size={16} /> Add task
        </Button>
      </form>
      <Grid className={`matrix-grid${compact ? " matrix-grid-compact" : ""}`}>
        {elements.map((element) => (
          <ElementQuadrant
            key={element.id}
            element={element}
            onDeleteTask={onDeleteTask}
            onToggleComplete={onToggleComplete}
            onToggleOrbit={onToggleOrbit}
            tasks={tasks.filter((task) => task.element === element.id)}
          />
        ))}
      </Grid>
    </Box>
  );
}

function ElementQuadrant({
  element,
  onDeleteTask,
  onToggleComplete,
  onToggleOrbit,
  tasks,
}: {
  element: ElementDefinition;
  onDeleteTask: (taskId: string) => void;
  onToggleComplete: (task: Task) => void;
  onToggleOrbit: (task: Task) => void;
  tasks: Task[];
}) {
  return (
    <Box
      className="element-quadrant"
      style={{ "--element-color": element.color } as React.CSSProperties}
    >
      <Flex
        className="quadrant-title-row"
        align="center"
        justify="space-between"
      >
        <Flex align="center" gap="2">
          <span className="element-icon">
            <Icon name={element.icon} size={15} />
          </span>
          <Box>
            <Text className="element-name">{element.name} ring</Text>
            <Text className="element-description">{element.title}</Text>
          </Box>
        </Flex>
        <span className="element-action">{element.action}</span>
      </Flex>
      <Box className="quadrant-tasks">
        {tasks.length === 0 ? (
          <Text className="empty-task">Nothing here yet</Text>
        ) : (
          tasks.map((task) => (
            <Flex
              key={task.id}
              className={`task-row${task.done ? " is-done" : ""}`}
              align="center"
              gap="2"
            >
              <IconButton
                aria-label={
                  task.done ? "Mark task incomplete" : "Complete task"
                }
                className={`task-check${task.done ? " is-checked" : ""}`}
                variant="ghost"
                onClick={() => onToggleComplete(task)}
              >
                {task.done && <Icon name="check" size={13} />}
              </IconButton>
              <Text className="task-title">{task.title}</Text>
              <IconButton
                aria-label={
                  task.orbit ? "Unlock task from orbit" : "Target lock task"
                }
                className={`task-target${task.orbit ? " is-locked" : ""}`}
                variant="ghost"
                onClick={() => onToggleOrbit(task)}
              >
                <Icon name="target" size={15} />
              </IconButton>
              <IconButton
                aria-label="Delete task"
                className="task-delete"
                variant="ghost"
                onClick={() => onDeleteTask(task.id)}
              >
                <Icon name="trash" size={14} />
              </IconButton>
            </Flex>
          ))
        )}
      </Box>
    </Box>
  );
}
