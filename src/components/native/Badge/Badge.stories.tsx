import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'PDX Native/Data Display/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'success', 'warning', 'error', 'info'] },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { label: 'Badge', variant: 'default' } };
export const Success: Story = { args: { label: 'Packed', variant: 'success' } };
export const Warning: Story = { args: { label: 'Pending', variant: 'warning' } };
export const Error: Story = { args: { label: 'Missing', variant: 'error' } };
export const Info: Story = { args: { label: 'New', variant: 'info' } };
