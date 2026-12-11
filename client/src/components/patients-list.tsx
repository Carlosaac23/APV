import Patient from '@/components/patient';
import { usePatients } from '@/context/patients-provider';

export default function PatientsList() {
  const { patients } = usePatients();

  return (
    <>
      {patients.length ? (
        <>
          <h2
            id='patients-heading'
            tabIndex={-1}
            className='my-6 text-center text-xl font-bold text-sky-950 md:text-2xl'
          >
            Patients
          </h2>

          {patients.map(patient => (
            <Patient key={patient._id} patient={patient} />
          ))}
        </>
      ) : (
        <>
          <h2
            id='patients-heading'
            tabIndex={-1}
            className='my-6 text-center text-xl font-bold text-sky-950 md:text-2xl'
          >
            No Patients Yet
          </h2>
        </>
      )}
    </>
  );
}
