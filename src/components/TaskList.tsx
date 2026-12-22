import { Button, HStack, List } from "@chakra-ui/react";
import type { ListValue } from "../App";

interface Props {
  list: ListValue[];
}
const TaskList = ({ list }: Props) => {
  if (list.length == 0) return
  return (
    <>
      <HStack>
        <List.Root marginLeft="40px">
          {list.map((list, index) => (
            <>
              <HStack marginBottom="20px">
                <li key={index}>{list.text}</li>
                <Button onClick={(e)=>console.log(index)}>Delete</Button>
              </HStack>
            </>
          ))}
        </List.Root>
        
      </HStack>
    </>
  );
};

export default TaskList;
