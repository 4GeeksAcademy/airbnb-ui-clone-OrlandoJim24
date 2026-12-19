interface ResultsHeaderProps {
  count: number;
}

const ResultsHeader = ({ count }: ResultsHeaderProps) => {
  return (
    <h1 className="text-lg font-semibold text-gray-900">
      {count} {count === 1 ? "result" : "results"}
    </h1>
  );
};

export default ResultsHeader;
