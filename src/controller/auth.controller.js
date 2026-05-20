import { registerService, loginService } from "../service/auth.service.js";

import generateToken from "../utils/generateToken.js";

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const userId = await registerService(username, email, password);

    const token = generateToken({userId});

    res.status(201).json({
      success: true,
      msg: "User register  Successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await loginService(email, password);

    const token = generateToken(user.id);

    res.status(200).json({
      success: true,
      token,
      user,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};
