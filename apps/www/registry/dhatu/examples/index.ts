import type { ComponentType } from 'react';
import AccordionDemo from './accordion-demo';
import AlertDemo from './alert-demo';
import AvatarDemo from './avatar-demo';
import BadgeDemo from './badge-demo';
import BadgeIcons from './badge-icons';
import BadgeIntents from './badge-intents';
import BadgeLink from './badge-link';
import BreadcrumbDemo from './breadcrumb-demo';
import ButtonDemo from './button-demo';
import ButtonIcons from './button-icons';
import ButtonIntents from './button-intents';
import ButtonLink from './button-link';
import ButtonLoading from './button-loading';
import ButtonSizes from './button-sizes';
import ButtonVariants from './button-variants';
import CalendarDemo from './calendar-demo';
import CardDemo from './card-demo';
import ChartDemo from './chart-demo';
import CheckboxDemo from './checkbox-demo';
import CheckboxDisabled from './checkbox-disabled';
import CheckboxIndeterminate from './checkbox-indeterminate';
import ChipDemo from './chip-demo';
import ColorPickerDemo from './color-picker-demo';
import ComboboxDemo from './combobox-demo';
import DialogControlled from './dialog-controlled';
import DialogDemo from './dialog-demo';
import DialogForm from './dialog-form';
import DisclosureDemo from './disclosure-demo';
import DrawerDemo from './drawer-demo';
import EmptyStateDemo from './empty-state-demo';
import FieldControls from './field-controls';
import FieldDemo from './field-demo';
import FieldInvalid from './field-invalid';
import FieldValidation from './field-validation';
import FilePickerDemo from './file-picker-demo';
import InputButton from './input-button';
import InputDemo from './input-demo';
import InputSizes from './input-sizes';
import InputStates from './input-states';
import LightboxDemo from './lightbox-demo';
import MenuDemo from './menu-demo';
import MetricDemo from './metric-demo';
import NumberFieldDemo from './number-field-demo';
import PaginationDemo from './pagination-demo';
import PasswordInputDemo from './password-input-demo';
import PopoverDemo from './popover-demo';
import ProgressDemo from './progress-demo';
import RadioGroupDemo from './radio-group-demo';
import RatingDemo from './rating-demo';
import RichTextEditorDemo from './rich-text-editor-demo';
import SelectDemo from './select-demo';
import SeparatorDemo from './separator-demo';
import SidebarDemo from './sidebar-demo';
import SignaturePadDemo from './signature-pad-demo';
import SkeletonDemo from './skeleton-demo';
import StepperDemo from './stepper-demo';
import SwitchDemo from './switch-demo';
import SwitchDisabled from './switch-disabled';
import SwitchSettings from './switch-settings';
import TableDemo from './table-demo';
import TabsDemo from './tabs-demo';
import TabsPill from './tabs-pill';
import TabsVertical from './tabs-vertical';
import TextareaDemo from './textarea-demo';
import TextareaField from './textarea-field';
import ToastDemo from './toast-demo';
import ToggleGroupDemo from './toggle-group-demo';
import ToolbarDemo from './toolbar-demo';
import TooltipDemo from './tooltip-demo';
import TooltipGroup from './tooltip-group';
import TooltipSides from './tooltip-sides';
import VerificationCodeDemo from './verification-code-demo';

// Every example shown in the docs. The key is the file name without its extension.
export const examples = {
  'chip-demo': ChipDemo,
  'lightbox-demo': LightboxDemo,
  'rich-text-editor-demo': RichTextEditorDemo,
  'toolbar-demo': ToolbarDemo,
  'stepper-demo': StepperDemo,
  'signature-pad-demo': SignaturePadDemo,
  'calendar-demo': CalendarDemo,
  'drawer-demo': DrawerDemo,
  'toggle-group-demo': ToggleGroupDemo,
  'disclosure-demo': DisclosureDemo,
  'sidebar-demo': SidebarDemo,
  'toast-demo': ToastDemo,
  'chart-demo': ChartDemo,
  'color-picker-demo': ColorPickerDemo,
  'file-picker-demo': FilePickerDemo,
  'rating-demo': RatingDemo,
  'password-input-demo': PasswordInputDemo,
  'verification-code-demo': VerificationCodeDemo,
  'empty-state-demo': EmptyStateDemo,
  'metric-demo': MetricDemo,
  'radio-group-demo': RadioGroupDemo,
  'popover-demo': PopoverDemo,
  'menu-demo': MenuDemo,
  'combobox-demo': ComboboxDemo,
  'select-demo': SelectDemo,
  'accordion-demo': AccordionDemo,
  'number-field-demo': NumberFieldDemo,
  'progress-demo': ProgressDemo,
  'alert-demo': AlertDemo,
  'skeleton-demo': SkeletonDemo,
  'pagination-demo': PaginationDemo,
  'breadcrumb-demo': BreadcrumbDemo,
  'table-demo': TableDemo,
  'card-demo': CardDemo,
  'avatar-demo': AvatarDemo,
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
