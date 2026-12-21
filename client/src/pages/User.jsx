export default function User() {
  const params = useParams();

  return <h1>USER: #{params.id}</h1>;
}
