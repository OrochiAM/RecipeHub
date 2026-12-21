import { useParams } from 'react-router-dom';

export default function User() {
  const params = useParams();

  return (
    <main>
      <h1>USER: #{params.id}</h1>
    </main>
  );
}
