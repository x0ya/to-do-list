import { useState } from "react";
import SearchInput from "./components/SearchInput";
import TaskList from "./components/TaskList";

export interface ListValue {
  text: string;
}

const App = () => {
  const [list, setList] = useState<ListValue[]>([]);
  console.log(list);
  console.log(list[2]);
  return (
    <>
      <SearchInput onAdd={(text) => setList([...list, { text }])}></SearchInput>
      <TaskList list={list}></TaskList>
    </>
  );
};

export default App;
