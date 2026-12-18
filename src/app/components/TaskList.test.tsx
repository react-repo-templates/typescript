import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskList from "./TaskList";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

const readStoredTasks = (): Task[] =>
  JSON.parse(localStorage.getItem("tasks") ?? "null") as Task[];

describe("TaskList", () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  const tasks = [
    { id: 1, text: "Buy milk", completed: false },
    { id: 2, text: "Do laundry", completed: true },
  ];

  it("renders the title", () => {
    render(<TaskList />);
    expect(screen.getByText("Task List")).toBeInTheDocument();
  });

  it("renders the list of tasks", () => {
    render(<TaskList tasks={tasks} />);
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByText("Buy milk")).not.toHaveStyle("text-decoration: line-through");
    expect(screen.getByText("Do laundry")).toBeInTheDocument();
    expect(screen.getByText("Do laundry")).toHaveStyle("text-decoration: line-through");
  });

  it("renders a message when the task list is empty", () => {
    render(<TaskList />);
    expect(screen.getByText("No tasks to display")).toBeInTheDocument();
  });

  it("stores tasks into local storage", () => {
    render(<TaskList tasks={tasks} />);
    expect(readStoredTasks()).toEqual(tasks);
  });

  it("does not render a message when the task list is empty in props, but exists in local storage", () => {
    render(<TaskList tasks={tasks} />);
    cleanup();
    render(<TaskList />);
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByText("Do laundry")).toBeInTheDocument();
    expect(screen.queryByText("No tasks to display")).not.toBeInTheDocument();
  });

  it("adds a task from the input and the Add button", async () => {
    render(<TaskList />);
    await userEvent.type(screen.getByRole("textbox"), "Walk the dog");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("Walk the dog")).toBeInTheDocument();
    expect(screen.getByText("Walk the dog")).not.toHaveStyle("text-decoration: line-through");
    expect(screen.queryByText("No tasks to display")).not.toBeInTheDocument();

    const stored = readStoredTasks();
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe("Walk the dog");
    expect(stored[0].completed).toBe(false);
    expect(typeof stored[0].id).toBe("number");
  });

  it.each([
    [
      1,
      [
        { id: 1, text: "Buy milk", completed: false },
        { id: 2, text: "Do laundry", completed: true },
        { id: 3, text: "Task 3", completed: false },
      ],
    ],
    [
      0,
      [
        { id: 1, text: "Task 1", completed: false },
        { id: 2, text: "Task 2", completed: false },
        { id: 3, text: "Task 3", completed: false },
      ],
    ],
  ])(
    "with  given tasks, on click on Remove button with index %p, corresponding task is deleted",
    async (targetIndex, tasks) => {
      render(<TaskList tasks={tasks} />);
      let removeButtons = screen.getAllByText("Remove");

      await userEvent.click(removeButtons[targetIndex]);
      removeButtons = screen.getAllByText("Remove");
      expect(removeButtons).toHaveLength(tasks.length - 1);
      expect(screen.queryByText(tasks[targetIndex].text)).not.toBeInTheDocument();
      tasks
        .filter((_, index) => index !== targetIndex)
        .forEach((task) => {
          expect(screen.getByText(task.text)).toBeInTheDocument();
        });
      expect(readStoredTasks()).toEqual(
        tasks.filter((_, index) => index !== targetIndex)
      );
    });

    test("clicking the checkbox toggles the strikethrough style", async () => {
      const tasks = [
        { id: 1, text: "Task 1", completed: false },
        { id: 2, text: "Task 2", completed: false },
      ];
      render(<TaskList tasks={tasks} />);
      const [checkbox1, checkbox2] = await screen.findAllByRole("checkbox");
      let taskElement = screen.getByText("Task 1");

      expect(taskElement).not.toHaveStyle("text-decoration: line-through");
      await userEvent.click(checkbox1);
      expect(taskElement).toHaveStyle("text-decoration: line-through");
      expect(readStoredTasks().find((task) => task.id === 1)?.completed).toBe(true);

      await userEvent.click(checkbox1);
      expect(screen.getByText("Task 1")).not.toHaveStyle("text-decoration: line-through");
      expect(readStoredTasks().find((task) => task.id === 1)?.completed).toBe(false);

      taskElement = screen.getByText("Task 2");
      expect(taskElement).not.toHaveStyle("text-decoration: line-through");
      await userEvent.click(checkbox2);
      expect(taskElement).toHaveStyle("text-decoration: line-through");
      expect(readStoredTasks().find((task) => task.id === 2)?.completed).toBe(true);
    });
});
