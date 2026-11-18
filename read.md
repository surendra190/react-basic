1.simple props update in child via sending a callback function from parent component
<Child name={name} onChangeName={setName} />
in child 
  return (
    <div>
      <p>{name}</p>
      <button onClick={() => onChangeName('rahul')}>Submit</button>
      <br />
      List
      <ul>
        {' '}
        {(data ?? []).map((val) => (
          <li key={val.id}>{val.title}</li>
        ))}
      </ul>
    </div>
2.fetch and axios geting data 
  // useEffect(() => {
  //   fetch('https://jsonplaceholder.typicode.com/posts')
  //     .then((response) => response.json())
  //     .then((json) => console.log(json));

  //   axios
  //     .get('https://jsonplaceholder.typicode.com/posts')
  //     .then((res) => setData1(res.data))
  //     .catch((err) => console.log(err));
  // }, []);

  3.wrting reusable logic within custom hooks
  like useLocalStore,useFetch.jsx files.