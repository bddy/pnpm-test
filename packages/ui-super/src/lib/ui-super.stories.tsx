import type { Meta, StoryObj } from '@storybook/react-vite';
import { Internal } from '@pnpm-test/internal';
import { UiSuper } from './ui-super';
import { expect } from 'storybook/test';

const meta = {
  component: UiSuper,
  title: 'UiSuper',
} satisfies Meta<typeof UiSuper>;
export default meta;

type Story = StoryObj<typeof UiSuper>;

export const Primary = {
  args: {},
  render: () => (
    <div>
      <UiSuper />
      <Internal />
    </div>
  ),
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/UiSuper/gi)).toBeTruthy();
  },
} satisfies Story;
