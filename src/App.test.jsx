import { fireEvent, render, screen } from "@testing-library/react";
import axios from "axios";
import { expect, it, vi } from "vitest";
import App from "./App";

vi.mock("axios");

it("shows a searched city's weather after pressing Enter", async () => {
  axios.get.mockResolvedValue({ data: { name: "Bengaluru", weather: [{ main: "Clear" }] } });
  render(<App />);
  const search = screen.getByPlaceholderText("Enter Location");
  fireEvent.change(search, { target: { value: "Bengaluru" } });
  fireEvent.keyPress(search, { key: "Enter", charCode: 13 });
  expect(await screen.findByRole("heading", { name: "Bengaluru" })).toBeTruthy();
  expect(screen.getByText("Clear")).toBeTruthy();
});
