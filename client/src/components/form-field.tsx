import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { useId, useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group';
import { Textarea } from '@/components/ui/textarea';

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  description: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  required?: boolean;
}

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  type = 'text',
  autoComplete = 'off',
  multiline = false,
  required = true,
}: FormFieldProps<T>) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState, formState }) => {
        const checked = fieldState.isTouched || formState.isSubmitted;
        const invalid = checked && fieldState.invalid;
        const valid = checked && !fieldState.invalid && String(field.value ?? '').length > 0;
        const inputProps = {
          ...field,
          id,
          autoComplete,
          required,
          'aria-invalid': invalid,
          'aria-describedby': `${id}-description${invalid ? ` ${id}-error` : ''}`,
          'data-valid': valid || undefined,
        };
        return (
          <Field data-invalid={invalid}>
            <FieldLabel htmlFor={id} className='gap-1 text-sm font-semibold text-sky-800'>
              {label}
              {required && (
                <span aria-hidden='true' className='text-red-600'>
                  *
                </span>
              )}
            </FieldLabel>
            {type === 'password' ? (
              <InputGroup aria-invalid={invalid} data-valid={valid || undefined}>
                <InputGroupInput {...inputProps} type={visible ? 'text' : 'password'} />
                <InputGroupAddon align='inline-end'>
                  <InputGroupButton
                    type='button'
                    size='icon-sm'
                    aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                    aria-pressed={visible}
                    onClick={() => setVisible(value => !value)}
                  >
                    {visible ? <EyeOff /> : <Eye />}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            ) : multiline ? (
              <Textarea {...inputProps} rows={4} />
            ) : (
              <Input {...inputProps} type={type} />
            )}
            <FieldDescription id={`${id}-description`} className='text-xs'>
              {description}
            </FieldDescription>
            {invalid && <FieldError id={`${id}-error`} errors={[fieldState.error]} />}
            {valid && (
              <span className='flex items-center gap-1 text-sm text-green-700'>
                <CheckCircle2 aria-hidden='true' className='size-4' />
                <span className='sr-only'>{label} </span>Looks good
              </span>
            )}
          </Field>
        );
      }}
    />
  );
}
