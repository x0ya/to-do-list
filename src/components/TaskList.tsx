import { List } from "@chakra-ui/react";
import type { ListValue } from "../App";

interface Props {
    list: ListValue[];
}
const TaskList = ({list} : Props) => {
  return (
    <List.Root>
        {list.map((list, index) => <List.Item key={index}>{list.text}</List.Item>)}
    </List.Root>
  );
};

export default TaskList;
