import { useState } from "react";
import SearchInput from "./components/SearchInput";
import TaskList from "./components/TaskList";

const App = () => {
  const [list, setList] = useState("");
  return (
    <>
      <SearchInput onAdd={(text) => setList(text)}></SearchInput>
      <TaskList onAdd={()=}></TaskList>
    </>
  );
};

export default App;
