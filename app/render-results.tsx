const ROW_COUNT = 5;

export default async function RenderResults({
  totalPayloadBytes,
}: {
  totalPayloadBytes: number;
}) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const results = buildResults({
    rowCount: ROW_COUNT,
    totalPayloadBytes,
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="rounded-md bg-green-500/10 p-4 text-lg text-green-600">
        payload bytes: {totalPayloadBytes}
      </p>

      <div className="flex gap-4 p-8">
        <table className="min-w-full border border-gray-300 bg-white">
          <thead>
            <tr>
              <th className="border-b px-4 py-2">id</th>
              <th className="border-b px-4 py-2">someText</th>
              <th className="border-b px-4 py-2">bytes</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.id}>
                <td className="border-b px-4 py-2">{result.id}</td>
                <td className="border-b px-4 py-2 font-mono text-xs break-all">
                  {result.someText}
                </td>
                <td className="border-b px-4 py-2 font-mono text-xs">
                  {result.someText.length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type ResultRow = {
  id: number;
  someText: string;
};

function buildResults(input: {
  rowCount: number;
  totalPayloadBytes: number;
}): ResultRow[] {
  const bytesPerRow = Math.floor(input.totalPayloadBytes / input.rowCount);

  return Array.from({ length: input.rowCount }, (_, index) => ({
    id: index + 1,
    someText: buildSafePayload(index + 1, bytesPerRow),
  }));
}

function buildSafePayload(id: number, targetBytes: number): string {
  const prefix = `row_${id}_`;
  const safeChunk = "abcdefghijklmnopqrstuvwxyz0123456789";
  let value = prefix;

  while (value.length < targetBytes) {
    value += safeChunk;
  }

  return value.slice(0, targetBytes);
}
