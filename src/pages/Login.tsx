import React from "react";
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import { AccountCircle, Lock } from "@mui/icons-material";
import authService from "../services/auth.service";
import axios from "axios";

export const Login = () => {
  const onFinish = async (values: any) => {
    try {
      const res = await authService.login(values);
      console.log(res, 'res');
      
      if (res.status === 200) {
        window.localStorage.setItem("token", res.data.data.token);
        window.localStorage.setItem("user", JSON.stringify(res.data.data.user));
        window.localStorage.setItem(
          "rolesAndStatuses",
          JSON.stringify(res.data.data.rolesAndStatuses)
        );
        window.localStorage.setItem(
          "roles",
          JSON.stringify(res.data.data.roles.items)
        );

        axios.defaults.headers.common.Authorization = `Bearer ${res.data.data.token}`;
        window.location.href = "/";
      }
    } catch (err: any) {
      if (err.response?.status === 401) {
        alert("Incorrect credentials!");
      } else if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Network error");
      }
      console.error(err);
    }
  };

  const [form, setForm] = React.useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFinish(form);
  };

  return (
    <Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexDirection="column"
    >
      <Typography
        variant="h4"
        sx={{
          color: "#073C50",
          fontSize: 22,
          lineHeight: "48px",
          textAlign: "center",
          marginTop: 2,
        }}
      >
        Sistemi i Menaxhimit të Dosjeve
      </Typography>
      <Card sx={{ width: 420 }}>
        <CardHeader
          title={
            <Typography
              variant="h5"
              sx={{
                background: "#F0F2F5",
                color: "#073C50",
                fontSize: 22,
                lineHeight: "32px",
                padding: "13px 22px",
                textAlign: "center",
              }}
            >
              Login
            </Typography>
          }
          sx={{ p: 0 }}
        />
        <CardContent sx={{ p: "20px 0" }}>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ px: 2, display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              name="email"
              label="Email"
              variant="outlined"
              required
              fullWidth
              value={form.email}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <AccountCircle sx={{ mr: 1, color: "action.active" }} />
                ),
              }}
            />
            <TextField
              name="password"
              label="Password"
              type="password"
              variant="outlined"
              required
              fullWidth
              value={form.password}
              onChange={handleChange}
              InputProps={{
                startAdornment: <Lock sx={{ mr: 1, color: "action.active" }} />,
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{
                backgroundColor: "#073C50",
                color: "white",
                mt: 2,
                "&:hover": { backgroundColor: "#05506e" },
              }}
            >
              Login
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
