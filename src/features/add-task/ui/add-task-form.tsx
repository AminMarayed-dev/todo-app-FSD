import { Button } from "../../../shared/ui/button";
import { Input } from "../../../shared/ui/input";

function AddTaskForm() {
  return (
    <form>
      <h3>Todo List</h3>
      <div className="flex items-center justify-between">
        <Input label="add todo" />
        <Button>add todo</Button>
      </div>
    </form>
  );
}

export default AddTaskForm;
