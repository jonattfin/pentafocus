import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { Icon } from "../icons";
import type { NotesProps } from "../types";

export function MissionNotes({ notes, onNotesChange }: NotesProps) {
  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  return (
    <Box className="notes-card">
      <Flex className="notes-header" align="center" justify="space-between">
        <Flex align="center" gap="3">
          <span className="notes-icon">
            <Icon name="spark" size={17} />
          </span>
          <Box>
            <Heading as="h3" className="card-title">
              Mission scratchpad
            </Heading>
            <Text className="notes-hint">
              Catch a thought before it floats away.
            </Text>
          </Box>
        </Flex>
        <Text className="word-count">{wordCount} words</Text>
      </Flex>
      <textarea
        aria-label="Mission notes"
        className="notes-input"
        placeholder="Meeting notes, bright ideas, things to remember..."
        value={notes}
        onChange={(event) => onNotesChange(event.target.value)}
      />
      <Flex className="notes-footer" align="center" justify="space-between">
        <Text>
          <span className="save-dot" /> Saved in this browser
        </Text>
        {notes && (
          <Button
            variant="ghost"
            className="clear-notes"
            onClick={() => onNotesChange("")}
          >
            Clear notes
          </Button>
        )}
      </Flex>
    </Box>
  );
}
