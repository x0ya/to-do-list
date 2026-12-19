import { Box, Button, Input } from "@chakra-ui/react";
import { useForm } from "react-hook-form";

interface Props{
    onAdd: (searchText: string) => void;
}

interface FormValues {
  searchText: string;
}

const SearchInput = ({onAdd}: Props) => {
  const { register, handleSubmit } = useForm<FormValues>();
  const onSubmit = handleSubmit((data) => onAdd(data.searchText));
  return (
    <Box padding="20px">
      <form onSubmit={onSubmit}>
          <Input placeholder="...Enter your task" {...register("searchText")} />
          <Button type="submit">Add</Button>
      </form>
    </Box>
  );
};

export default SearchInput;
