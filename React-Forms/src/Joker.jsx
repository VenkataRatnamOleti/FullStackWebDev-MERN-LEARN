import { useEffect } from "react";
import { useState } from "react";

export default function Joker() {
  let [joke, setJoke] = useState({});
  const URL = "https://v2.jokeapi.dev/joke/Any";
  const getNewJoke = async () => {
    let response = await fetch(URL);
    let jsonResponse = await response.json();
    setJoke({
      setup: jsonResponse.setup,
      delivery: jsonResponse.delivery,
    });
  };

  useEffect(()=>{
    async function getJoke(){
        let response = await fetch(URL);
        let jsonResponse = await response.json();
        setJoke({
            setup: jsonResponse.setup,
            delivery: jsonResponse.delivery,
        });
    }
    getJoke();
  },[])

  return (
    <div>
      <h3>Setup : {joke.setup}</h3>
      <h3>Punchline : {joke.delivery}</h3>
      <button onClick={getNewJoke}>Get Joke</button>
    </div>
  );
}
