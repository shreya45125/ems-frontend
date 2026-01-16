import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeList from "./component/EmployeeList";
import AddEmployee from "./component/AddEmployee";
import UpdateEmployee from "./component/UpdateEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/add" element={<AddEmployee />} />
        <Route path="/update/:id" element={<UpdateEmployee />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

