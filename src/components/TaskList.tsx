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
        <List.Item>
          {list.map((task) => (
            <HStack marginBottom="20px" key={task.id}>
              <li>{task.text}</li>
              <Button onClick={() => onDelete(task.id)}>Delete</Button>
            </HStack>
          ))}
        </List.Item>
      </List.Root>
    </HStack>
  );
};

export default TaskList;
