import TodoList from "./components/ToDoList";
export interface ListValue {
  text: string;
  id: number;
}

const App = () => {
  return (
    <>
      <TodoList></TodoList>
    </>
  );
};

export default App;
