async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store",
  });
  return res.json();
}

export default async function HealthPage() {
  const data = await getData();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Health Check ✅</h1>
      <pre className="mt-4 bg-gray-100 p-4 rounded text-black">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}