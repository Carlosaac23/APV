import { AccountFormLayout } from '@/components/account-form-layout';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useRecover } from '@/hooks/use-recover';

export default function ForgotPassword() {
  const { form, handleSubmit } = useRecover();
  return (
    <AccountFormLayout title='Recover your password'>
      <form noValidate onSubmit={handleSubmit} aria-busy={form.formState.isSubmitting}>
        <fieldset disabled={form.formState.isSubmitting} className='space-y-6'>
          <FormField
            control={form.control}
            name='email'
            label='Email'
            description='For example, carlos@example.com.'
            type='email'
            autoComplete='email'
          />
          <SubmitButton pending={form.formState.isSubmitting}>Recover password</SubmitButton>
        </fieldset>
      </form>
    </AccountFormLayout>
  );
}
