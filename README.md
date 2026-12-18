## Task for topic Typescript

Create a TypeScript-enabled React application that allows the user to create a task list. The application should have the following features:  
• Add a new task using a text input and a button with the text `Add`.  
• Remove a task from the list using a button with the text `Remove`.  
• Change the status of a task from "completed" to "uncompleted" and vice versa using a checkbox.  
Additionally, the application should have the ability to store the list of tasks in the browser's local storage and load it when the page is reopened.
Read [this article](https://sentry.io/answers/referenceerror-localstorage-is-not-defined-in-next-js/) about connection local storage to the **Next.js** applications.

 <img src="public/todo-list-video.gif" width="400">

Please use `TaskList` and `TaskItem` components for the implementation. You can use styles from [globals.css](./src/app/globals.css).

TaskList component:

- Should receive a list of tasks as props.
- If the list of tasks is not set in props, the component should try to retrieve it from local storage.
- Should keep the list in its own state. Adding, removing, or toggling a task updates that state.
- Should store the current list of tasks in local storage under the key `"tasks"`, including after a task is added, removed, or toggled.
- Should render a title (`"Task List"`), one text input, a button with the text `Add`, and a list of TaskItem components.
- Clicking `Add` adds a task whose text is the current input value, whose `completed` value is `false`, and whose `id` is a number.
- If the list of tasks is empty, should render a message saying "No tasks to display".

TaskItem component:

- Should receive props:
  - task: An object representing the task to be displayed. This object should have the following properties:
    - id: A unique identifier for the task. This property should be of type number.
    - text: The text of the task. This property should be of type string.
    - completed: A boolean value that indicates whether the task has been completed or not. This property should be of type boolean.
  - onRemove: A callback function that will be called when the user clicks the `Remove` button on the task. The function should remove the task from the list of tasks. This prop should be of type (id: number) => void.
  - onToggle: A callback function that will be called when the user clicks the checkbox on the task. The function should toggle the completion status of the task. This prop should be of type (id: number) => void.
- Should render the task text and a checkbox. The checkbox is checked when `completed` is true and unchecked when it is false.
- If the task is completed, the element that renders the task text has the style `text-decoration: line-through`. Otherwise that element does not have this style.
- Should have a button with the text `Remove`.


Here is an example of how the TaskItem component might be used with these props:

```javascript
<TaskItem
  task={{
    id: 1,
    text: "Buy groceries",
    completed: false,
  }}
  onRemove={(id) => handleRemoveTask(id)}
  onToggle={(id) => handleToggleTask(id)}
/>
```

_Note: please, avoid using type 'any' in your implementation_

Use `npm run dev` for running the application and `npm test` for testing.
