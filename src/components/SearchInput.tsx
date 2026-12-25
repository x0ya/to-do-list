import { Box, Button, Group, Input } from "@chakra-ui/react";
import { useForm } from "react-hook-form";

interface Props {
  onAdd: (searchText: string) => void;
}

interface FormValues {
  searchText: string;
}

const SearchInput = ({ onAdd }: Props) => {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const onSubmit = handleSubmit((data) => {
    onAdd(data.searchText);
    reset();
  });
  return (
    <Box padding="20px">
      <form onSubmit={onSubmit}>
        <Group>
          <Input placeholder="...Enter your task" {...register("searchText")} />
          <Button type="submit">Add</Button>
        </Group>
      </form>
    </Box>
  );
};

export default SearchInput;
