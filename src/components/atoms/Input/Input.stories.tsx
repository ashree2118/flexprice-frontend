// import type { Meta, StoryObj } from '@storybook/react';
// import   Input  from './Input';

// const meta = {
//   title: 'Atoms/Input',
//   component: Input,
//   parameters: {
//     layout: 'centered',
//   },
//   tags: ['autodocs'],
// } satisfies Meta<typeof Input>;

// export default meta;
// type Story = StoryObj<typeof meta>;

// export const Default: Story = {
//   args: {
//     placeholder: 'Enter text here',
//   },
// };

// export const WithLabel: Story = {
//   args: {
//     label: 'Email',
//     placeholder: 'Enter your email',
//     type: 'email',
//   },
// };

// export const WithError: Story = {
//   args: {
//     label: 'Password',
//     type: 'password',
//     error: 'Password must be at least 8 characters',
//     placeholder: 'Enter your password',
//   },
// };

// export const Disabled: Story = {
//   args: {
//     label: 'Username',
//     placeholder: 'Enter your username',
//     disabled: true,
//   },
// };

// export const FullWidth: Story = {
//   args: {
//     label: 'Full Name',
//     placeholder: 'Enter your full name',
//     fullWidth: true,
//   },
//   parameters: {
//     layout: 'padded',
//   },
// };

// export const WithValue: Story = {
//   args: {
//     label: 'Name',
//     value: 'John Doe',
//     placeholder: 'Enter your name',
//   },
// };

import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import Input from './Input';

const meta = {
	title: 'Atoms/Input',
	component: Input,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		type: {
			control: 'select',
			options: ['text', 'email', 'password', 'number'],
			description: 'HTML input type',
		},
		label: {
			control: 'text',
			description: 'Optional label displayed above the input',
		},
		error: {
			control: 'text',
			description: 'Error message displayed below the input. Also changes input styling to an error state.',
		},
		disabled: {
			control: 'boolean',
			description: 'Disables the input field',
		},
	},
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		placeholder: 'Enter text here',
	},
};

export const WithLabel: Story = {
	args: {
		label: 'Email',
		placeholder: 'Enter your email',
		type: 'email',
	},
};

export const WithError: Story = {
	args: {
		label: 'Password',
		type: 'password',
		error: 'Password must be at least 8 characters',
		placeholder: 'Enter your password',
	},
};

export const Disabled: Story = {
	args: {
		label: 'Username',
		placeholder: 'Enter your username',
		disabled: true,
	},
};

export const FullWidth: Story = {
	args: {
		label: 'Full Name',
		placeholder: 'Enter your full name',
		className: 'w-full',
	},
	parameters: {
		layout: 'padded',
	},
};

export const InteractiveTyping: Story = {
	args: {
		label: 'Test Input',
		placeholder: 'Type something...',
	},
	play: async ({ canvasElement }) => {
		// 1. Setup the testing environment
		const canvas = within(canvasElement);
		const inputElement = canvas.getByPlaceholderText('Type something...');

		// 2. Simulate user behavior
		await userEvent.type(inputElement, 'FlexPrice Intern');

		// 3. Assert the value changed correctly
		await expect(inputElement).toHaveValue('FlexPrice Intern');
	},
};
