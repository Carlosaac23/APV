import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm as useHookForm } from 'react-hook-form';

import { usePatients } from '@/context/patients-provider';
import { patientSchema } from '@/lib/form-schemas';

export function useForm() {
  const { patient, savePatient, saving } = usePatients();
  const form = useHookForm({
    resolver: zodResolver(patientSchema),
    mode: 'onTouched',
    defaultValues: { name: '', owner: '', email: '', discharged: '', symptoms: '' },
  });
  const { reset } = form;
  useEffect(() => {
    reset(
      patient
        ? {
            name: patient.name,
            owner: patient.owner,
            email: patient.email,
            discharged: patient.discharged.slice(0, 10),
            symptoms: patient.symptoms,
          }
        : { name: '', owner: '', email: '', discharged: '', symptoms: '' }
    );
  }, [patient, reset]);
  const handleSubmit = form.handleSubmit(async values => {
    const discharged =
      patient && values.discharged === patient.discharged.slice(0, 10)
        ? patient.discharged
        : values.discharged;
    if (await savePatient({ ...values, discharged, id: patient?._id ?? null })) reset();
  });
  return { form, handleSubmit, saving, id: patient?._id };
}
