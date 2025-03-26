declare module "react-tabs" {
  import * as React from "react";

  export interface TabsProps {
    children?: React.ReactNode;
    className?: string;
    selectedIndex?: number;
    defaultIndex?: number;
    onSelect?: (index: number, lastIndex: number, event: Event) => void;
  }

  export class Tabs extends React.Component<TabsProps> {}

  export interface TabListProps {
    children?: React.ReactNode;
    className?: string;
  }
  export class TabList extends React.Component<TabListProps> {}

  export interface TabProps {
    children?: React.ReactNode;
    className?: string;
    disabled?: boolean;
    selectedClassName?: string;
    disabledClassName?: string;
  }
  export class Tab extends React.Component<TabProps> {}

  export interface TabPanelProps {
    children?: React.ReactNode;
    className?: string;
    selectedClassName?: string;
  }
  export class TabPanel extends React.Component<TabPanelProps> {}
}
