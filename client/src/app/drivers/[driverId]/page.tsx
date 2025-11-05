import { getDriverDetails } from "@/lib/api";

export default async function DriverPage({ params }: { params: { driverId: string } }) {
  const driver = await getDriverDetails(params.driverId);

  return (
    <div className="max-w-xl mx-auto bg-[#111] text-[#f5f5f5] mt-12 p-8 rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.2)]">
      <h2 className="text-center mb-4 text-3xl font-[Orbitron,sans-serif] font-extrabold uppercase text-[#e10600] skew-x-[-10deg] 
                     drop-shadow-[2px_2px_0_#000]">
        {driver.givenName} {driver.familyName}
      </h2>

      <p className="mb-3 leading-relaxed">
        <strong>Nationalité :</strong> {driver.nationality}
      </p>
      <p className="mb-3 leading-relaxed">
        <strong>Date de naissance :</strong> {driver.dateOfBirth}
      </p>
      <p className="leading-relaxed">
        <strong>Wikipedia :</strong>{" "}
        <a
          href={driver.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e10600] font-semibold hover:underline"
        >
          {driver.url}
        </a>
      </p>
    </div>
  );
}
