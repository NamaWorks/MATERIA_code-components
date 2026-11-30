import type { Meta, StoryObj } from '@storybook/react-vite';
import { CtaCodeComponent } from './CtaCodeComponent';

const meta: Meta<typeof CtaCodeComponent> = {
  title: 'Components/CtaCodeComponent',
  component: CtaCodeComponent,
  parameters: {
    layout: 'centered',
  },
  args: {
    title: 'EMPIEZA TU PROYECTO',
    href: '#',
    variant: 'black',
  },
};

export default meta;
type Story = StoryObj<typeof CtaCodeComponent>;

export const Black: Story = {
  parameters: { backgrounds: { default: 'light' } },
};

export const Light: Story = {
  args: { variant: 'light' },
  parameters: { backgrounds: { default: 'dark' } },
};

export const White: Story = {
  args: { variant: 'white' },
  parameters: { backgrounds: { default: 'dark' } },
};

export const CustomLabel: Story = {
  args: { title: 'CONTACTA AHORA' },
  parameters: { backgrounds: { default: 'light' } },
};
