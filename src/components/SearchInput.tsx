import { Box, Button, Group, Input } from "@chakra-ui/react";
import { useForm } from "react-hook-form";

interface FormValues {
  searchText: string;
}

const SearchInput = () => {
  const { register, handleSubmit } = useForm<FormValues>();
  const onSubmit = handleSubmit((data) => console.log(data.searchText));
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
