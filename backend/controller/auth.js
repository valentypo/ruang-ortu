import axios from "axios";
import jwt from "jsonwebtoken";
import RefreshToken from "../models/RefreshToken.js";
import User from "../models/User.js";

const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { userId: user._id, email: user.email, name: user.name },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "1h" }
  );

  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  return { accessToken, refreshToken };
};

export const googleAuth = async (req, res) => {
  try {
    const { token } = req.body;

    const googleResponse = await axios.get(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${token}`
    );

    const { email, name, picture, sub } = googleResponse.data;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        googleId: sub,
        email,
        username: name,
        picture,
      });
    }
    const { accessToken, refreshToken } = generateTokens(user);

    // store or update refresh token
    let storedToken = await RefreshToken.findOne({ userId: user._id });
    if (storedToken) {
      storedToken.token = refreshToken;
      storedToken.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      await storedToken.save();
    } else {
      await RefreshToken.create({
        userId: user._id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
    }

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const message =
      user.createdAt.getTime() > Date.now() - 10 * 1000
        ? "Signup successful"
        : "Login successful";

    return res.status(200).json({
      message,
      accessToken,
      user,
    });
  } catch (error) {
    console.error("Google auth error:", error);
    res.status(500).json({ message: "Google authentication failed" });
  }
};

// export const googleSignup = async (req, res) => {
//   try {
//     const { token } = req.body;

//     const googleResponse = await axios.get(
//       `https://oauth2.googleapis.com/tokeninfo?id_token=${token}`
//     );

//     const { email, name, picture, sub } = googleResponse.data;

//     let existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res
//         .status(400)
//         .json({ message: "User already exists, please login" });
//     }

//     const newUser = await User.create({
//       googleId: sub,
//       email,
//       username: name,
//       picture,
//     });

//     await newUser.save();

//     const { accessToken, refreshToken } = generateTokens(newUser);

//     await RefreshToken.create({
//       userId: newUser._id,
//       token: refreshToken,
//       expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//     });

//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     return res.status(201).json({
//       message: "Signup successful",
//       accessToken,
//       user: newUser,
//     });
//   } catch (error) {
//     console.error("Google signup error:", error);
//     res.status(500).json({ message: "Signup failed" });
//   }
// };

// export const googleLogin = async (req, res) => {
//   try {
//     const { token } = req.body;

//     const googleResponse = await axios.get(
//       `https://oauth2.googleapis.com/tokeninfo?id_token=${token}`
//     );

//     const { email } = googleResponse.data;

//     const user = await User.findOne({ email });
//     if (!user)
//       return res
//         .status(404)
//         .json({ message: "User not found, please sign up first" });

//     const { accessToken, refreshToken } = generateTokens(user);

//     let storedToken = await RefreshToken.findOne({ userId: user._id });
//     if (storedToken) {
//       storedToken.token = refreshToken;
//       storedToken.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
//       await storedToken.save();
//     } else {
//       await RefreshToken.create({
//         userId: user._id,
//         token: refreshToken,
//         expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//       });
//     }

//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     return res.status(200).json({
//       message: "Login successful",
//       accessToken,
//       user,
//     });
//   } catch (error) {
//     console.error("Google login error:", error);
//     res.status(500).json({ message: "Login failed" });
//   }
// };

export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.sendStatus(401);

    const storedToken = await RefreshToken.findOne({ token: refreshToken });
    if (!storedToken) return res.sendStatus(403);

    jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET,
      async (err, decoded) => {
        if (err) return res.sendStatus(403);

        const user = await User.findById(decoded.id);
        if (!user) return res.sendStatus(404);

        const accessToken = jwt.sign(
          { id: user._id, email: user.email, username: user.username },
          process.env.JWT_ACCESS_SECRET,
          { expiresIn: "1h" }
        );

        return res.status(200).json({ accessToken });
      }
    );
  } catch (error) {
    console.log("Error in refreshing token:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.sendStatus(204);

    await RefreshToken.deleteOne({ token: refreshToken });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("error in logging out" + error);
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};
