import { AccountFormLayout } from '@/components/account-form-layout';
import AdminNav from '@/components/admin-nav';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useChangePassword } from '@/hooks/use-change-password';

export default function ChangePassword() {
  const { form, handleSubmit } = useChangePassword();
  return (
    <>
      <AdminNav />
      <AccountFormLayout title='Change password' links={false}>
        <form noValidate onSubmit={handleSubmit} aria-busy={form.formState.isSubmitting}>
          <fieldset disabled={form.formState.isSubmitting} className='space-y-6'>
            <FormField
              control={form.control}
              name='current_password'
              label='Current password'
              description='Enter the password you use to log in.'
              type='password'
              autoComplete='current-password'
            />
            <FormField
              control={form.control}
              name='new_password'
              label='New password'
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
            <SubmitButton pending={form.formState.isSubmitting}>Save password</SubmitButton>
          </fieldset>
        </form>
      </AccountFormLayout>
    </>
  );
}
