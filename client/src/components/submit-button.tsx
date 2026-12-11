import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export function SubmitButton({
  pending,
  children,
}: {
  pending: boolean;
  children: React.ReactNode;
}) {
  return (
    <Button type='submit' disabled={pending} className='w-full sm:w-auto'>
      {pending && <Spinner />} {children}
    </Button>
  );
}
