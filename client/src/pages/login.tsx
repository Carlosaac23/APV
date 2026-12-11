import { AccountFormLayout } from '@/components/account-form-layout';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useLogin } from '@/hooks/use-login';

export default function Login() {
  const { form, handleSubmit } = useLogin();
  return (
    <AccountFormLayout title='Log in and manage your patients'>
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
          <FormField
            control={form.control}
            name='password'
            label='Password'
            description='Enter your account password.'
            type='password'
            autoComplete='current-password'
          />
          <SubmitButton pending={form.formState.isSubmitting}>Log in</SubmitButton>
        </fieldset>
      </form>
    </AccountFormLayout>
  );
}
