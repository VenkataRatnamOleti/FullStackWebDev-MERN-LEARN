import InfoBox from "./InfoBox";
import SearchForm from "./SearchForm";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


export default function WeatherApp() {
  return (
    <div>
      <SearchForm />
      <InfoBox />
    </div>
  );
}
