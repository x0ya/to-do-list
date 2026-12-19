import { List } from "@chakra-ui/react";
import type { ListValue } from "../App";

interface Props {
    list: ListValue;
}
const TaskList = ({list} : Props) => {
  return (
    <List.Root>
        <List.Item>{list.text}</List.Item>
    </List.Root>
  );
};

export default TaskList;
