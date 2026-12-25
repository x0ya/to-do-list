import { Button, HStack, List } from "@chakra-ui/react";
import type { ListValue } from "../App";

interface Props {
  list: ListValue[];
  onDelete: (id: number) => void;
}
const TaskList = ({ list, onDelete }: Props) => {
  if (list.length === 0) return null;
  return (
    <HStack>
      <List.Root marginLeft="40px">
        {list.map((task) => (
          <HStack marginBottom="20px" key={task.id}>
            <List.Item>{task.text}</List.Item>
            <Button onClick={() => onDelete(task.id)}>Delete</Button>
            <Button>Edit</Button>
          </HStack>
        ))}
      </List.Root>
    </HStack>
  );
};

export default TaskList;
