import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe("Task Manager Tests", () => {

  // Test 1: Application renders
  test("renders Task Manager heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Task Manager" })
    ).toBeInTheDocument();
  });

  // Test 2: Add Task
  test("adds a new task", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByPlaceholderText("Enter a new task"),
      "Learn Docker"
    );

    await user.click(
      screen.getByRole("button", { name: "Add Task" })
    );

    expect(
      screen.getByText("Learn Docker")
    ).toBeInTheDocument();
  });

  // Test 3: Delete Task
  test("deletes a task", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByPlaceholderText("Enter a new task"),
      "Learn Docker"
    );

    await user.click(
      screen.getByRole("button", { name: "Add Task" })
    );

    await user.click(
      screen.getByRole("button", { name: "Delete" })
    );

    expect(
      screen.queryByText("Learn Docker")
    ).not.toBeInTheDocument();
  });

  // Test 4: Complete Task
  test("marks a task as completed", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByPlaceholderText("Enter a new task"),
      "Learn Docker"
    );

    await user.click(
      screen.getByRole("button", { name: "Add Task" })
    );

    const checkbox = screen.getByRole("checkbox");

    await user.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  // Test 5: Empty Task Validation
  test("does not add an empty task", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Add Task" })
    );

    expect(
      screen.getByText("No tasks available")
    ).toBeInTheDocument();
  });

});