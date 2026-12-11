import { useEffect, useState } from 'react';

import Form from '@/components/form';
import PatientsList from '@/components/patients-list';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { usePatients } from '@/context/patients-provider';

export default function AdminPatients() {
  const [open, setOpen] = useState(false);
  const { patient } = usePatients();
  useEffect(() => {
    if (patient) {
      setOpen(true);
      requestAnimationFrame(() =>
        document.getElementById('patient-form')?.scrollIntoView({ block: 'start' })
      );
    }
  }, [patient]);
  return (
    <section className='py-6'>
      <h1 className='px-6 text-center text-[26px] font-black text-sky-950 md:text-4xl'>
        Patient management
      </h1>
      <div className='mt-6 flex flex-col md:flex-row'>
        <Collapsible open={open} onOpenChange={setOpen} className='md:w-1/2 lg:w-2/5'>
          <div className='px-6 md:hidden'>
            <CollapsibleTrigger asChild>
              <Button type='button' className='w-full'>
                {open ? 'Hide form' : 'Show form'}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent
            forceMount
            id='patient-form'
            className='patient-form-content data-[state=closed]:hidden md:data-[state=closed]:block'
          >
            <Form />
          </CollapsibleContent>
        </Collapsible>
        <div className='md:w-1/2 lg:w-3/5'>
          <PatientsList />
        </div>
      </div>
    </section>
  );
}
