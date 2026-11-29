import InfoBox from "./InfoBox";
import SearchForm from "./SearchForm";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { useState } from "react";


export default function WeatherApp() {
  let [info, setInfo] = useState({});

  let handleInfo = (newInfo) => {
    setInfo(newInfo);
  }
  return (
    <div>
      <SearchForm handleInfo={handleInfo}/>
      <InfoBox response={info}/>
    </div>
  );
}
