export function Post(props) {

  console.log(props.content)

  return (
    <div>
      <strong>{props.name}</strong>
      <p>{props.content}</p>
    </div>
  )
}
