 
import { Router } from "express";

import {
    logoutUser,
    registerUser,
    loginUser,
    refreshAccessToken,
    changeCurrentPassword,
    getCurrentUser,
    updateCurrentAvatar,
    updateUserCoverImage,
    getUserChannelProfile,
    getWatchHistory,
    updateAccount
} from "../controllers/user.controllers.js";

import { upload } from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// Register
router.route("/register").post(
    upload.fields([
        { name: "avatar", maxCount: 1 },
        { name: "coverImage", maxCount: 1 }
    ]),
    registerUser
);

// Login
router.route("/login").post(loginUser);

// Logout
router.route("/logout").post(verifyJWT, logoutUser);

// Refresh Token
router.route("/refresh-token").post(refreshAccessToken);

// Change Password
router.route("/change-password").post(verifyJWT, changeCurrentPassword);

// Current User
router.route("/current-user").get(verifyJWT, getCurrentUser);

// Update Account
router.route("/update-account").patch(verifyJWT, updateAccount);

// Update Avatar
router.route("/update-avatar").patch(
    verifyJWT,
    upload.single("avatar"),
    updateCurrentAvatar
);

// Update Cover Image
router.route("/coverImage").patch(
    verifyJWT,
    upload.single("coverImage"),
    updateUserCoverImage
);

// Channel Profile
router.route("/c/:username").get(verifyJWT, getUserChannelProfile);

// Watch History
router.route("/watch-history").get(verifyJWT, getWatchHistory);

export default router;
