import { AccountFormLayout } from '@/components/account-form-layout';
import { FormField } from '@/components/form-field';
import { PageLink as Link } from '@/components/page-link';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useReset } from '@/hooks/use-reset';

export default function ResetPassword() {
  const { form, handleSubmit, status } = useReset();
  return (
    <AccountFormLayout title='Reset your password' links={false}>
      {status === 'loading' && (
        <div role='status' className='flex items-center gap-2'>
          <Spinner />
          Checking your link…
        </div>
      )}
      {status === 'invalid' && (
        <Alert variant='destructive'>
          <AlertDescription>
            This link is invalid or has expired. Request a new password reset.
          </AlertDescription>
        </Alert>
      )}
      {status === 'complete' && (
        <Alert>
          <AlertDescription>Your password has been updated.</AlertDescription>
        </Alert>
      )}
      {status === 'valid' && (
        <form noValidate onSubmit={handleSubmit} aria-busy={form.formState.isSubmitting}>
          <fieldset disabled={form.formState.isSubmitting} className='space-y-6'>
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
            <SubmitButton pending={form.formState.isSubmitting}>Reset password</SubmitButton>
          </fieldset>
        </form>
      )}
      {status === 'complete' && (
        <Button asChild className='mt-6'>
          <Link to='/login'>Log in</Link>
        </Button>
      )}
      {status === 'invalid' && (
        <Button asChild className='mt-6'>
          <Link to='/forgot-password'>Request another link</Link>
        </Button>
      )}
    </AccountFormLayout>
  );
}
