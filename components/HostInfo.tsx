interface HostInfoProps {
  hostName: string;
  yearsHosting: number;
}

const HostInfo = ({ hostName, yearsHosting }: HostInfoProps) => {
  return (
    <section className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-200 text-2xl">
        👤
      </div>

      <div>
        <h2 className="font-semibold text-gray-900">
          Hosted by {hostName}
        </h2>
        <p className="text-sm text-gray-600">
          {yearsHosting} {yearsHosting === 1 ? "year" : "years"} hosting
        </p>
      </div>
    </section>
  );
};

export default HostInfo;
