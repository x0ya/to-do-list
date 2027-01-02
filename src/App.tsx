import PostList from "./components/PostList";
export interface ListValue {
  text: string;
  id: number;
}

const App = () => {
  return (
    <>
      <PostList></PostList>
    </>
  );
  
};

export default App;
