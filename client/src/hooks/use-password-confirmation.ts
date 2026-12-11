import { useEffect } from 'react';
import { useWatch, type FieldValues, type Path, type UseFormReturn } from 'react-hook-form';

export function usePasswordConfirmation<T extends FieldValues>(
  form: UseFormReturn<T>,
  passwordName: Path<T>,
  confirmationName: Path<T>
) {
  const { control, trigger, formState, getFieldState } = form;
  const password = useWatch({ control, name: passwordName });
  const touched = getFieldState(confirmationName, formState).isTouched || formState.isSubmitted;
  useEffect(() => {
    if (touched) void trigger(confirmationName);
  }, [password, touched, trigger, confirmationName]);
}
