import { AccountFormLayout } from '@/components/account-form-layout';
import AdminNav from '@/components/admin-nav';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useEditProfile } from '@/hooks/use-edit-profile';

export default function EditProfile() {
  const { form, handleSubmit } = useEditProfile();
  return (
    <>
      <AdminNav />
      <AccountFormLayout title='Edit profile' links={false}>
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
              name='web'
              required={false}
              label='Website'
              description='Optional. For example, https://yourclinic.com.'
              type='text'
              autoComplete='url'
            />
            <FormField
              control={form.control}
              name='phone'
              required={false}
              label='Phone'
              description='Optional. Include your country code, for example +57 300 123 4567.'
              type='tel'
              autoComplete='tel'
            />
            <FormField
              control={form.control}
              name='email'
              label='Email'
              description='For example, carlos@example.com.'
              type='email'
              autoComplete='email'
            />
            <SubmitButton pending={form.formState.isSubmitting}>Save changes</SubmitButton>
          </fieldset>
        </form>
      </AccountFormLayout>
    </>
  );
}
