import { Calendar, momentLocalizer } from 'react-big-calendar';
import "react-big-calendar/lib/css/react-big-calendar.css";
import './App.css';
import moment from 'moment';


function App() {

  const localizer = momentLocalizer(moment)

  return (
    <div className="App">
      <header className="App-header">
        <Calendar
      localizer={localizer}
      startAccessor="start"
      endAccessor="end"
      style={{ height: "100vh", width: "100vh" }}
        />
      </header>
    </div>
  );
}

export default App;
