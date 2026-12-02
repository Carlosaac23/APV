import type { PropsWithChildren } from 'react';

import { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'sonner';

import type { Patient, PatientInput } from '@/types/patient';

import { axiosClient } from '@/config/axios';
import { useAuth } from '@/context/auth-provider';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

interface PatientsContextValue {
  patients: Patient[];
  patient: Patient | null;
  savePatient: (patient: PatientInput) => Promise<void>;
  editPatient: (patient: Patient) => void;
  deletePatient: (patientId: string) => void;
}

const PatientsContext = createContext<PatientsContextValue | null>(null);

export function PatientsProvider({ children }: PropsWithChildren) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patient, setPatient] = useState<Patient | null>(null);
  const { auth } = useAuth();

  useEffect(() => {
    async function getPatients() {
      try {
        const token = localStorage.getItem('apv_token');

        if (!token) return;

        const config = {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        };

        const { data } = await axiosClient.get<Patient[]>('/patients', config);
        setPatients(data);
      } catch (error) {
        console.error(error);
      }
    }

    getPatients();
  }, [auth]);

  async function savePatient(patient: PatientInput) {
    const token = localStorage.getItem('apv_token');
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };

    // If patient has an ID, it means the patient is being updated
    if (patient.id) {
      try {
        const { data, status } = await axiosClient.put<{ msg: string }>(
          `/patients/${patient.id}`,
          patient,
          config
        );
        if (status !== 201) {
          toast.error(data.msg || 'Unexpected error');
          return;
        }
        const { id, ...fields } = patient;

        setPatients(current =>
          current.map(patientState =>
            patientState._id === id ? { ...patientState, ...fields } : patientState
          )
        );
        toast.success(data?.msg);
      } catch (error) {
        toast.error(getApiErrorMessage(error));
      }

      return;
    }

    // If not, it means the patient is being added
    try {
      const { data } = await axiosClient.post<{ msg: string; patient: Patient }>(
        '/patients',
        patient,
        config
      );

      setPatients(current => [data.patient, ...current]);
      toast.success(data?.msg);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  function editPatient(patient: Patient) {
    setPatient(patient);
  }

  <div className='bg-sky-50'></div>;

  function deletePatient(patientId: string) {
    toast.info('Are you sure you want to delete this patient?', {
      actionButtonStyle: {
        backgroundColor: 'oklch(70.4% 0.191 22.216)',
        fontWeight: 'bold',
      },
      cancelButtonStyle: {
        backgroundColor: 'oklch(74.6% 0.16 232.661)',
        color: 'white',
        fontWeight: 'bold',
      },
      style: {
        backgroundColor: 'oklch(97.7% 0.013 236.62)',
        color: 'oklch(74.6% 0.16 232.661)',
      },
      action: {
        label: 'Yes',
        onClick: () => confirmDelete(patientId),
      },
      cancel: {
        label: 'No',
        onClick: () => toast.dismiss(),
      },
    });
  }

  async function confirmDelete(patientId: string) {
    try {
      const token = localStorage.getItem('apv_token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };

      const { data } = await axiosClient.delete(`/patients/${patientId}`, config);

      setPatients(current => current.filter(patientState => patientState._id !== patientId));
      return toast.success(data?.msg);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  return (
    <PatientsContext.Provider
      value={{ patients, savePatient, editPatient, patient, deletePatient }}
    >
      {children}
    </PatientsContext.Provider>
  );
}

export function usePatients() {
  const context = useContext(PatientsContext);
  if (!context) {
    throw new Error('usePatients must be used within PatientsProvider');
  }
  return context;
}
