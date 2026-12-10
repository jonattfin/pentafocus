"use client";

import { Box, Button, Flex, Stack, Text } from "@chakra-ui/react";
import { BrandMark, Icon } from "../icons";
import { navigation } from "../pentafocus-data";
import type { ViewId } from "../types";

export function Sidebar({
  view,
  onNavigate,
}: {
  view: ViewId;
  onNavigate: (view: ViewId) => void;
}) {
  return (
    <Box as="aside" className="sidebar">
      <Flex className="brand-lockup" align="center" gap="3">
        <BrandMark />
        <Box>
          <Text className="brand-name">PentaFocus</Text>
          <Text className="brand-caption">YOUR PERSONAL FOCUS ENGINE</Text>
        </Box>
      </Flex>
      <Box className="nav-section">
        <Text className="nav-label">WORKSPACE</Text>
        <Stack gap="1">
          {navigation.map((item) => (
            <Button
              key={item.id}
              className={`nav-item${view === item.id ? " is-active" : ""}`}
              variant="ghost"
              justifyContent="flex-start"
              onClick={() => onNavigate(item.id)}
            >
              <Icon name={item.icon} size={17} />
              {item.label}
              {item.id === "workspace" && <span className="nav-dot" />}
            </Button>
          ))}
        </Stack>
      </Box>
      <Box className="sidebar-bottom">
        <Box className="sidebar-tip">
          <Icon name="spark" size={18} />
          <Text className="tip-title">A little goes a long way</Text>
          <Text className="tip-copy">
            One focused session is all it takes to build momentum.
          </Text>
        </Box>
        <Flex className="profile-row" align="center" gap="3">
          <span className="avatar">A</span>
          <Box>
            <Text className="profile-name">Alex Morgan</Text>
            <Text className="profile-caption">Free plan</Text>
          </Box>
          <Icon name="grid" size={15} className="profile-menu-icon" />
        </Flex>
      </Box>
    </Box>
  );
}

export function TopBar({ dateLabel }: { dateLabel: string }) {
  return (
    <Flex
      as="header"
      className="top-bar"
      align="center"
      justify="space-between"
    >
      <Box>
        <Text className="top-date">{dateLabel || "Your focus dashboard"}</Text>
        <Text className="top-subtitle">
          A little more intentional, one day at a time.
        </Text>
      </Box>
      <Flex className="top-actions" align="center" gap="3">
        <span className="status-pill">
          <span /> All systems calm
        </span>
        <span className="top-avatar">A</span>
      </Flex>
    </Flex>
  );
}
