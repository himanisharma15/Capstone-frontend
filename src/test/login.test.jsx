import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Login from "../pages/Login";

test("allows a user to enter login details", async () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AuthProvider>
  );

  await userEvent.type(screen.getByLabelText(/full name/i), "Asha Nair");
  await userEvent.type(screen.getByLabelText(/email address/i), "asha@example.com");

  expect(screen.getByRole("button", { name: /continue/i })).toBeEnabled();
});
