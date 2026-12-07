import {Router} from "express"
import passport from "../config/passport.js"
import gito from "../models/User.js"
import jwt from "jsonwebtoken"

const router = Router()

/**
 * @method GET
 * @route /api/auth/github
 * @desc Initiates the Google OAuth flow (redirects to Google)
 * @access Public
 */
router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["user:email"],
    session: false
  })
)
router.get("/github/callback",passport.authenticate("github",{
    session:false,
    failureRedirect:"/"
}),(req,res)=>{
    console.log(req.user);
    res.json({
        user:req.user
    })

});
export default router