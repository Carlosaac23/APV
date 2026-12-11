import { AccountFormLayout } from '@/components/account-form-layout';
import { PageLink as Link } from '@/components/page-link';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useConfirm } from '@/hooks/use-confirm';

export default function ConfirmAccount() {
  const { status, message } = useConfirm();
  return (
    <AccountFormLayout title='Confirm your account' links={false}>
      {status === 'loading' ? (
        <div role='status' className='flex items-center gap-2'>
          <Spinner />
          Confirming your account…
        </div>
      ) : (
        <Alert variant={status === 'error' ? 'destructive' : 'default'}>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}
      {status === 'confirmed' && (
        <Button asChild className='mt-6'>
          <Link to='/login'>Log in</Link>
        </Button>
      )}
    </AccountFormLayout>
  );
}
