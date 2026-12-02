import type { SubmitEvent } from 'react';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { usePatients } from '@/context/patients-provider';

export function useForm() {
  const [id, setId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [owner, setOwner] = useState('');
  const [email, setEmail] = useState('');
  const [discharged, setDischarged] = useState('');
  const [symptoms, setSymptoms] = useState('');

  const { savePatient, patient } = usePatients();

  useEffect(() => {
    if (patient?.name) {
      setId(patient._id);
      setName(patient.name);
      setOwner(patient.owner);
      setEmail(patient.email);
      setDischarged(patient.discharged.slice(0, 10));
      setSymptoms(patient.symptoms);
    }
  }, [patient]);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (name === '' || owner === '' || email === '' || discharged === '' || symptoms === '') {
      toast.error('All fields are required');
      return;
    }

    const savedDischarged =
      patient && id === patient._id && discharged === patient.discharged.slice(0, 10)
        ? patient.discharged
        : discharged;

    savePatient({ id, name, owner, email, discharged: savedDischarged, symptoms });

    setId(null);
    setName('');
    setOwner('');
    setEmail('');
    setDischarged('');
    setSymptoms('');
  }

  return {
    id,
    name,
    setName,
    owner,
    setOwner,
    email,
    setEmail,
    discharged,
    setDischarged,
    symptoms,
    setSymptoms,
    handleSubmit,
  };
}
