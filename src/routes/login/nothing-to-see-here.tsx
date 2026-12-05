import { createFileRoute } from "@tanstack/react-router";
import { Container, Typography } from "@mui/material";
import { useEffect } from "react";

export const Route = createFileRoute("/login/nothing-to-see-here")({
  component: NothingToSeeHerePage,
});

function NothingToSeeHerePage() {
  useEffect(() => {
    // Browsers ignore this for tabs not opened by a script, so the page stays put then.
    const timer = setTimeout(() => window.close(), 5_000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Container
      maxWidth="md"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: 2,
      }}
    >
      <Typography sx={{ fontSize: "8rem", lineHeight: 1 }}>🤫</Typography>
      <Typography variant="h5">You were never here.</Typography>
    </Container>
  );
}
