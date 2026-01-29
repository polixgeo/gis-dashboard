import type { ThemeConfig } from 'antd';

/**
 * Apple-Inspired Dark Theme for Ant Design
 * Premium, refined aesthetic with glass morphism elements
 */
export const darkTheme: ThemeConfig = {
  token: {
    // Primary accent - refined gold
    colorPrimary: '#ffd60a',
    colorPrimaryHover: '#ffdf33',
    colorPrimaryActive: '#e6c200',
    colorPrimaryBg: 'rgba(255, 214, 10, 0.15)',
    colorPrimaryBgHover: 'rgba(255, 214, 10, 0.25)',

    // Background hierarchy
    colorBgBase: '#000000',
    colorBgContainer: 'rgba(28, 28, 30, 0.72)',
    colorBgElevated: 'rgba(44, 44, 46, 0.65)',
    colorBgLayout: '#000000',
    colorBgSpotlight: 'rgba(30, 30, 32, 0.78)',

    // Text hierarchy with refined opacity
    colorText: 'rgba(255, 255, 255, 0.92)',
    colorTextSecondary: 'rgba(255, 255, 255, 0.55)',
    colorTextTertiary: 'rgba(255, 255, 255, 0.35)',
    colorTextQuaternary: 'rgba(255, 255, 255, 0.18)',

    // Borders - subtle and refined
    colorBorder: 'rgba(255, 255, 255, 0.1)',
    colorBorderSecondary: 'rgba(255, 255, 255, 0.06)',

    // Status colors - Apple system colors
    colorSuccess: '#30d158',
    colorWarning: '#ff9f0a',
    colorError: '#ff453a',
    colorInfo: '#64d2ff',

    // Typography - SF Pro approximation
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', system-ui, sans-serif",
    fontSize: 14,
    fontSizeHeading1: 34,
    fontSizeHeading2: 28,
    fontSizeHeading3: 22,
    fontSizeHeading4: 17,
    fontSizeHeading5: 15,

    // Refined border radius
    borderRadius: 10,
    borderRadiusLG: 14,
    borderRadiusSM: 6,
    borderRadiusXS: 4,

    // Smooth animations
    motionDurationFast: '150ms',
    motionDurationMid: '250ms',
    motionDurationSlow: '400ms',
    motionEaseInOut: 'cubic-bezier(0.25, 1, 0.5, 1)',
    motionEaseOut: 'cubic-bezier(0.16, 1, 0.3, 1)',

    // Control sizing
    controlHeight: 40,
    controlHeightLG: 48,
    controlHeightSM: 32,

    // Spacing
    padding: 16,
    paddingLG: 24,
    paddingSM: 12,
    paddingXS: 8,
    margin: 16,
    marginLG: 24,
    marginSM: 12,
    marginXS: 8,
  },
  components: {
    Layout: {
      headerBg: 'rgba(30, 30, 32, 0.78)',
      siderBg: 'rgba(30, 30, 32, 0.78)',
      bodyBg: '#000000',
      headerHeight: 52,
    },
    Menu: {
      darkItemBg: 'transparent',
      darkItemSelectedBg: 'rgba(255, 214, 10, 0.15)',
      darkItemHoverBg: 'rgba(255, 255, 255, 0.05)',
      darkItemColor: 'rgba(255, 255, 255, 0.55)',
      darkItemSelectedColor: '#ffd60a',
    },
    Card: {
      colorBgContainer: 'rgba(28, 28, 30, 0.72)',
      colorBorderSecondary: 'rgba(255, 255, 255, 0.06)',
      borderRadiusLG: 14,
    },
    Button: {
      colorPrimary: '#ffd60a',
      colorPrimaryHover: '#ffdf33',
      colorPrimaryActive: '#e6c200',
      primaryColor: '#000000',
      borderRadius: 10,
      controlHeight: 40,
      controlHeightLG: 48,
      fontWeight: 600,
    },
    Input: {
      colorBgContainer: 'rgba(28, 28, 30, 0.72)',
      colorBorder: 'rgba(255, 255, 255, 0.06)',
      colorBorderHover: 'rgba(255, 255, 255, 0.1)',
      activeBorderColor: '#ffd60a',
      activeShadow: '0 0 0 3px rgba(255, 214, 10, 0.15)',
      borderRadius: 10,
    },
    Select: {
      colorBgContainer: 'rgba(28, 28, 30, 0.72)',
      colorBgElevated: 'rgba(30, 30, 32, 0.95)',
      colorBorder: 'rgba(255, 255, 255, 0.06)',
      borderRadius: 10,
      optionSelectedBg: 'rgba(255, 214, 10, 0.15)',
    },
    Tree: {
      nodeHoverBg: 'rgba(255, 255, 255, 0.05)',
      nodeSelectedBg: 'rgba(255, 214, 10, 0.15)',
      colorBgContainer: 'transparent',
    },
    Collapse: {
      colorBgContainer: 'rgba(28, 28, 30, 0.72)',
      headerBg: 'transparent',
      contentBg: 'transparent',
      borderRadiusLG: 10,
    },
    Tabs: {
      colorBgContainer: 'transparent',
      inkBarColor: '#ffd60a',
      itemSelectedColor: '#ffd60a',
      itemHoverColor: 'rgba(255, 255, 255, 0.92)',
    },
    Table: {
      colorBgContainer: 'rgba(28, 28, 30, 0.72)',
      headerBg: 'rgba(44, 44, 46, 0.65)',
      rowHoverBg: 'rgba(255, 255, 255, 0.05)',
      borderRadius: 10,
    },
    Tooltip: {
      colorBgSpotlight: 'rgba(30, 30, 32, 0.95)',
      borderRadius: 6,
    },
    Dropdown: {
      colorBgElevated: 'rgba(30, 30, 32, 0.95)',
      borderRadiusLG: 10,
    },
    Modal: {
      colorBgElevated: 'rgba(30, 30, 32, 0.95)',
      borderRadiusLG: 14,
    },
    Message: {
      contentBg: 'rgba(30, 30, 32, 0.95)',
      borderRadiusLG: 10,
    },
    Notification: {
      colorBgElevated: 'rgba(30, 30, 32, 0.95)',
      borderRadiusLG: 14,
    },
    Badge: {
      colorBgContainer: '#ffd60a',
      colorText: '#000000',
    },
    Spin: {
      colorPrimary: '#ffd60a',
    },
    Switch: {
      colorPrimary: '#30d158',
      colorPrimaryHover: '#34d860',
    },
    Checkbox: {
      colorPrimary: '#ffd60a',
      colorPrimaryHover: '#ffdf33',
      borderRadiusSM: 4,
    },
    Radio: {
      colorPrimary: '#ffd60a',
      colorPrimaryHover: '#ffdf33',
    },
    Slider: {
      colorPrimary: '#ffd60a',
      colorPrimaryBorderHover: '#ffdf33',
      handleColor: '#ffd60a',
      trackBg: '#ffd60a',
    },
    Progress: {
      colorSuccess: '#30d158',
      defaultColor: '#ffd60a',
    },
  },
};
