import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { Card, CardContent } from '@/components/ui/card';
import { useForm } from '@/hooks/use-form';

export default function Form() {
  const { form, handleSubmit, id, saving } = useForm();
  return (
    <div className='px-6 pb-6'>
      <h2 className='my-6 text-center text-xl font-bold text-sky-950 md:text-2xl'>
        {id ? 'Edit patient' : 'Add your patients'}
      </h2>
      <Card className='mx-auto max-w-xl'>
        <CardContent>
          <form
            noValidate
            onSubmit={handleSubmit}
            aria-busy={form.formState.isSubmitting || saving}
          >
            <fieldset disabled={form.formState.isSubmitting || saving} className='space-y-6'>
              <FormField
                control={form.control}
                name='name'
                label='Pet name'
                description='For example, Luna.'
              />
              <FormField
                control={form.control}
                name='owner'
                label='Pet owner'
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
                name='discharged'
                label='Discharge date'
                description='Choose the discharge date for this patient.'
                type='date'
              />
              <FormField
                control={form.control}
                name='symptoms'
                label='Pet symptoms'
                description='For example, loss of appetite for two days.'
                multiline
              />
              <SubmitButton pending={form.formState.isSubmitting || saving}>
                {id ? 'Save patient' : 'Add patient'}
              </SubmitButton>
            </fieldset>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
