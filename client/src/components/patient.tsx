import { useRef, useState } from 'react';

import type { Patient as PatientData } from '@/types/patient';

import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePatients } from '@/context/patients-provider';
import { formatDate } from '@/helpers/format-date';

export default function Patient({ patient }: { patient: PatientData }) {
  const { editPatient, deletePatient, saving } = usePatients();
  const deleteTrigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  async function confirmDelete() {
    setDeleting(true);
    if (await deletePatient(patient._id)) setOpen(false);
    setDeleting(false);
  }
  return (
    <Card className='mx-6 mb-6 break-words'>
      <CardContent>
        <dl className='space-y-2 text-base'>
          <div>
            <dt className='inline font-semibold text-sky-800'>Name </dt>
            <dd className='inline'>{patient.name}</dd>
          </div>
          <div>
            <dt className='inline font-semibold text-sky-800'>Owner </dt>
            <dd className='inline'>{patient.owner}</dd>
          </div>
          <div>
            <dt className='inline font-semibold text-sky-800'>Email </dt>
            <dd className='inline'>{patient.email}</dd>
          </div>
          <div>
            <dt className='inline font-semibold text-sky-800'>Discharge date </dt>
            <dd className='inline'>{formatDate(patient.discharged)}</dd>
          </div>
          <div>
            <dt className='inline font-semibold text-sky-800'>Symptoms </dt>
            <dd className='inline whitespace-pre-wrap'>{patient.symptoms}</dd>
          </div>
        </dl>
        <div className='mt-5 flex gap-3'>
          <Button type='button' disabled={saving} onClick={() => editPatient(patient)}>
            Edit
          </Button>
          <AlertDialog
            open={open}
            onOpenChange={value => {
              if (!deleting) setOpen(value);
            }}
          >
            <AlertDialogTrigger asChild>
              <Button ref={deleteTrigger} type='button' variant='destructive' disabled={saving}>
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent
              onCloseAutoFocus={event => {
                if (!deleteTrigger.current?.isConnected) {
                  event.preventDefault();
                  document.getElementById('patients-heading')?.focus();
                }
              }}
            >
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {patient.name}?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently removes this patient record.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
                <Button
                  type='button'
                  variant='destructive'
                  disabled={deleting}
                  onClick={confirmDelete}
                >
                  {deleting ? 'Deleting…' : 'Delete patient'}
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}
