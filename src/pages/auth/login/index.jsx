import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../../services/authServices";
import {
  Container,
  VideoBg,
  Overlay,
  Card,
  Title,
  Subtitle,
  Input,
  Button,
  FooterText,
  ErrorMsg
} from "./style";
import bgVideo from "../../../assets/videos/144257-784302968.mp4";

const Login = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [firebaseError, setFirebaseError] = useState("");

  const onSubmit = async (data) => {
    setFirebaseError("");
    try {
      const user = await loginUser(data.email.trim(), data.password);
      console.log("Logged in user:", user);
      navigate("/admin/dashboard");
    } catch (error) {
      console.log("Firebase login error:", error.message);
      if (error.code === "auth/user-not-found") {
        setFirebaseError("User not found. Please register first.");
      } else if (error.code === "auth/wrong-password") {
        setFirebaseError("Incorrect password.");
      } else if (error.code === "auth/invalid-email") {
        setFirebaseError("Invalid email format.");
      } else {
        setFirebaseError("Login failed. Please try again.");
      }
    }
  };

  return (
    <Container>
      <VideoBg autoPlay loop muted playsInline>
        <source src={bgVideo} type="video/mp4" />
      </VideoBg>
      <Overlay />
      
      <Card>
        <Title>Welcome Back</Title>
        <Subtitle>Login to Course Allocation System</Subtitle>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="email"
            placeholder="Email Address"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Enter a valid email" }
            })}
          />
          {errors.email && <ErrorMsg>{errors.email.message}</ErrorMsg>}

          <Input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" }
            })}
          />
          {errors.password && <ErrorMsg>{errors.password.message}</ErrorMsg>}
          {firebaseError && <ErrorMsg>{firebaseError}</ErrorMsg>}

          <Button type="submit">Login</Button>
        </form>

        <FooterText>
          Forgot Password?{" "}
          <span onClick={() => navigate("/auth/forgetPassword")}>Reset</span>
        </FooterText>
      </Card>
    </Container>
  );
};

export default Login;
