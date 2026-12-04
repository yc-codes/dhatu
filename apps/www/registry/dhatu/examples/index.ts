import type { ComponentType } from 'react';
import BadgeDemo from './badge-demo';
import BadgeIcons from './badge-icons';
import BadgeIntents from './badge-intents';
import BadgeLink from './badge-link';
import ButtonDemo from './button-demo';
import ButtonIcons from './button-icons';
import ButtonIntents from './button-intents';
import ButtonLink from './button-link';
import ButtonLoading from './button-loading';
import ButtonSizes from './button-sizes';
import ButtonVariants from './button-variants';
import CheckboxDemo from './checkbox-demo';
import CheckboxDisabled from './checkbox-disabled';
import CheckboxIndeterminate from './checkbox-indeterminate';
import DialogControlled from './dialog-controlled';
import DialogDemo from './dialog-demo';
import DialogForm from './dialog-form';
import FieldControls from './field-controls';
import FieldDemo from './field-demo';
import FieldInvalid from './field-invalid';
import FieldValidation from './field-validation';
import InputButton from './input-button';
import InputDemo from './input-demo';
import InputSizes from './input-sizes';
import InputStates from './input-states';
import SeparatorDemo from './separator-demo';
import SwitchDemo from './switch-demo';
import SwitchDisabled from './switch-disabled';
import SwitchSettings from './switch-settings';
import TabsDemo from './tabs-demo';
import TabsPill from './tabs-pill';
import TabsVertical from './tabs-vertical';
import TextareaDemo from './textarea-demo';
import TextareaField from './textarea-field';
import TooltipDemo from './tooltip-demo';
import TooltipGroup from './tooltip-group';
import TooltipSides from './tooltip-sides';

// Every example shown in the docs. The key is the file name without its extension.
export const examples = {
  'badge-demo': BadgeDemo,
  'badge-icons': BadgeIcons,
  'badge-intents': BadgeIntents,
  'badge-link': BadgeLink,
  'button-demo': ButtonDemo,
  'button-icons': ButtonIcons,
  'button-intents': ButtonIntents,
  'button-link': ButtonLink,
  'button-loading': ButtonLoading,
  'button-sizes': ButtonSizes,
  'button-variants': ButtonVariants,
  'checkbox-demo': CheckboxDemo,
  'checkbox-disabled': CheckboxDisabled,
  'checkbox-indeterminate': CheckboxIndeterminate,
  'dialog-controlled': DialogControlled,
  'dialog-demo': DialogDemo,
  'dialog-form': DialogForm,
  'field-controls': FieldControls,
  'field-demo': FieldDemo,
  'field-invalid': FieldInvalid,
  'field-validation': FieldValidation,
  'input-button': InputButton,
  'input-demo': InputDemo,
  'input-sizes': InputSizes,
  'input-states': InputStates,
  'separator-demo': SeparatorDemo,
  'switch-demo': SwitchDemo,
  'switch-disabled': SwitchDisabled,
  'switch-settings': SwitchSettings,
  'tabs-demo': TabsDemo,
  'tabs-pill': TabsPill,
  'tabs-vertical': TabsVertical,
  'textarea-demo': TextareaDemo,
  'textarea-field': TextareaField,
  'tooltip-demo': TooltipDemo,
  'tooltip-group': TooltipGroup,
  'tooltip-sides': TooltipSides,
} satisfies Record<string, ComponentType>;

export type ExampleName = keyof typeof examples;
