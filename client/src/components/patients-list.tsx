import Patient from '@/components/patient';
import { usePatients } from '@/context/patients-provider';

export default function PatientsList() {
  const { patients } = usePatients();
  console.log('patients', patients);

  return (
    <>
      {patients.length ? (
        <>
          <h2 className='my-6 text-center font-bold text-sky-950'>Patients</h2>

          {patients.map(patient => (
            <Patient key={patient._id} patient={patient} />
          ))}
        </>
      ) : (
        <>
          <h2 className='text-sly-950 my-6 text-center font-bold'>No Patients Yet</h2>
        </>
      )}
    </>
  );
}
