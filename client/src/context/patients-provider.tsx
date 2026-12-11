import type { PropsWithChildren } from 'react';

import { createContext, useState, useEffect, useContext, useRef } from 'react';
import { toast } from 'sonner';

import type { Patient, PatientInput } from '@/types/patient';

import { apiRequest } from '@/config/api';
import { useAuth } from '@/context/auth-provider';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

interface PatientsContextValue {
  patients: Patient[];
  patient: Patient | null;
  saving: boolean;
  savePatient: (patient: PatientInput) => Promise<boolean>;
  editPatient: (patient: Patient) => void;
  deletePatient: (patientId: string) => Promise<boolean>;
}

interface PatientSaveOperation {
  accountId: string;
  token: string;
}

const PatientsContext = createContext<PatientsContextValue | null>(null);

export function PatientsProvider({ children }: PropsWithChildren) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [pendingSave, setPendingSave] = useState<PatientSaveOperation | null>(null);
  const saveInFlight = useRef<PatientSaveOperation | null>(null);
  const { auth } = useAuth();
  const accountId = auth?._id;
  const activeAccount = useRef(accountId);
  activeAccount.current = accountId;
  const saving =
    pendingSave?.accountId === accountId &&
    pendingSave?.token === localStorage.getItem('apv_token');

  function isSavingCurrentSession() {
    return (
      saveInFlight.current?.accountId === accountId &&
      saveInFlight.current?.token === localStorage.getItem('apv_token')
    );
  }

  useEffect(() => {
    let active = true;
    setPatients([]);
    setPatient(null);
    const token = localStorage.getItem('apv_token');
    if (accountId && token) {
      apiRequest<Patient[]>('/patients', { token })
        .then(({ data }) => {
          if (active && activeAccount.current === accountId) setPatients(data);
        })
        .catch(error => {
          if (active) toast.error(getApiErrorMessage(error));
        });
    }
    return () => {
      active = false;
    };
  }, [accountId]);

  async function savePatient(input: PatientInput) {
    const token = localStorage.getItem('apv_token');
    const savingAccount = accountId;
    if (!savingAccount || !token || isSavingCurrentSession()) return false;
    const operation = { accountId: savingAccount, token };
    saveInFlight.current = operation;
    setPendingSave(operation);
    try {
      if (input.id) {
        const { data, status } = await apiRequest<{ msg: string }>(`/patients/${input.id}`, {
          method: 'PUT',
          body: input,
          token,
        });
        if (activeAccount.current !== savingAccount || localStorage.getItem('apv_token') !== token)
          return false;
        if (status !== 201) {
          toast.error(data.msg || 'Unable to update the patient.');
          return false;
        }
        const { id, ...fields } = input;
        setPatients(current =>
          current.map(item => (item._id === id ? { ...item, ...fields } : item))
        );
        toast.success(data.msg);
      } else {
        const { data } = await apiRequest<{ msg: string; patient: Patient }>('/patients', {
          method: 'POST',
          body: input,
          token,
        });
        if (activeAccount.current !== savingAccount || localStorage.getItem('apv_token') !== token)
          return false;
        setPatients(current => [data.patient, ...current]);
        toast.success(data.msg);
      }
      setPatient(null);
      return true;
    } catch (error) {
      if (activeAccount.current === savingAccount && localStorage.getItem('apv_token') === token) {
        toast.error(getApiErrorMessage(error));
      }
      return false;
    } finally {
      if (saveInFlight.current === operation) {
        saveInFlight.current = null;
        setPendingSave(current => (current === operation ? null : current));
      }
    }
  }

  function editPatient(selected: Patient) {
    if (!isSavingCurrentSession()) setPatient(selected);
  }

  async function deletePatient(patientId: string) {
    const token = localStorage.getItem('apv_token');
    const deletingAccount = accountId;
    if (!deletingAccount || !token || isSavingCurrentSession()) return false;
    try {
      const { data, status } = await apiRequest<{ msg: string }>(`/patients/${patientId}`, {
        method: 'DELETE',
        token,
      });
      if (activeAccount.current !== deletingAccount || localStorage.getItem('apv_token') !== token)
        return false;
      if (status !== 201) {
        toast.error(data.msg || 'Unable to delete the patient.');
        return false;
      }
      setPatients(current => current.filter(item => item._id !== patientId));
      setPatient(current => (current?._id === patientId ? null : current));
      toast.success(data.msg);
      return true;
    } catch (error) {
      if (
        activeAccount.current === deletingAccount &&
        localStorage.getItem('apv_token') === token
      ) {
        toast.error(getApiErrorMessage(error));
      }
      return false;
    }
  }

  return (
    <PatientsContext.Provider
      value={{ patients, patient, saving, savePatient, editPatient, deletePatient }}
    >
      {children}
    </PatientsContext.Provider>
  );
}

export function usePatients() {
  const context = useContext(PatientsContext);
  if (!context) throw new Error('usePatients must be used within PatientsProvider');
  return context;
}
