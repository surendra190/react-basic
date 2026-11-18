import React, { useState, useEffect } from 'react';
import axios from 'axios';
import useFetch from './useFetch';
function Child({ name, onChangeName }) {
  const [data1, setData1] = useState([]);
  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );
  // useEffect(() => {
  //   fetch('https://jsonplaceholder.typicode.com/posts')
  //     .then((response) => response.json())
  //     .then((json) => console.log(json));

  //   axios
  //     .get('https://jsonplaceholder.typicode.com/posts')
  //     .then((res) => setData1(res.data))
  //     .catch((err) => console.log(err));
  // }, []);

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
  );
}

export default Child;
