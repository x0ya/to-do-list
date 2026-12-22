import { useState } from "react";
import SearchInput from "./components/SearchInput";
import TaskList from "./components/TaskList";

export interface ListValue {
  text: string;
  id: number;
}

const App = () => {
  const [list, setList] = useState<ListValue[]>([]);
  return (
    <>
      <SearchInput onAdd={(text) => setList([...list, { text, id:Date.now() }])}></SearchInput>
      <TaskList list={list} onDelete={(id) => setList(list.filter(listItem => listItem.id !== id))}></TaskList>
    </>
  );
};

export default App;
