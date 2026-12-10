import { Box, Flex, Text } from "@chakra-ui/react";
import type { IconName } from "../icons";
import { Icon } from "../icons";

export function StatCard({
  label,
  value,
  icon,
  detail,
}: {
  label: string;
  value: string;
  icon: IconName;
  detail: string;
}) {
  return (
    <Flex className="stat-card" align="center" gap="3">
      <span className={`stat-icon stat-${icon}`}>
        <Icon name={icon} size={17} />
      </span>
      <Box>
        <Text className="stat-label">{label}</Text>
        <Flex align="baseline" gap="2">
          <Text className="stat-value">{value}</Text>
          <Text className="stat-detail">{detail}</Text>
        </Flex>
      </Box>
    </Flex>
  );
}
