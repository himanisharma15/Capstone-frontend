import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Search from "../pages/Search";

test("displays doctors after loading", async () => {
  const queryClient = new QueryClient();
  render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MemoryRouter>
          <Search />
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>
  );

  await waitFor(() =>
    expect(screen.getByText(/Dr\. Asha Nair/i)).toBeInTheDocument()
  );
});
