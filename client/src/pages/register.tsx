import { AccountFormLayout } from '@/components/account-form-layout';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useRegister } from '@/hooks/use-register';

export default function Register() {
  const { form, handleSubmit } = useRegister();
  return (
    <AccountFormLayout title='Create your account'>
      <form noValidate onSubmit={handleSubmit} aria-busy={form.formState.isSubmitting}>
        <fieldset disabled={form.formState.isSubmitting} className='space-y-6'>
          <FormField
            control={form.control}
            name='name'
            label='Name'
            description='For example, Carlos Acosta.'
            autoComplete='name'
          />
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
            description='Use at least 6 characters.'
            type='password'
            autoComplete='new-password'
          />
          <FormField
            control={form.control}
            name='confirmPassword'
            label='Confirm password'
            description='Enter the same password again.'
            type='password'
            autoComplete='new-password'
          />
          <SubmitButton pending={form.formState.isSubmitting}>Sign up</SubmitButton>
        </fieldset>
      </form>
    </AccountFormLayout>
  );
}
