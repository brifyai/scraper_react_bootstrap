'use client';

import { useState } from 'react';
import { Nav, Tab, Tabs as BootstrapTabs } from 'react-bootstrap';

interface TabsProps {
  defaultActiveKey?: string;
  defaultValue?: string;
  className?: string;
  children: React.ReactNode;
}

export function Tabs({ defaultActiveKey, defaultValue, className = '', children }: TabsProps) {
  return (
    <BootstrapTabs
      defaultActiveKey={defaultActiveKey || defaultValue}
      className={className}
    >
      {children}
    </BootstrapTabs>
  );
}

export function TabsList({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <Nav variant="tabs" className={className}>
      {children}
    </Nav>
  );
}

interface TabsTriggerProps {
  eventKey?: string;
  value?: string;
  className?: string;
  children: React.ReactNode;
}

export function TabsTrigger({ eventKey, value, className = '', children }: TabsTriggerProps) {
  const key = eventKey || value;
  return (
    <Nav.Item>
      <Nav.Link eventKey={key} className={className}>
        {children}
      </Nav.Link>
    </Nav.Item>
  );
}

interface TabsContentProps {
  eventKey?: string;
  value?: string;
  className?: string;
  children: React.ReactNode;
}

export function TabsContent({ eventKey, value, className = '', children }: TabsContentProps) {
  const key = eventKey || value;
  return (
    <Tab.Pane eventKey={key} className={className}>
      {children}
    </Tab.Pane>
  );
}
